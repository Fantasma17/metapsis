import { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { Alert, AlertDescription } from '../ui/alert';
import { 
  Camera, 
  CameraOff, 
  Send, 
  Mic, 
  MicOff, 
  AlertTriangle,
  Heart,
  Brain,
  Eye
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: string;
  senderId?: string;
  content: string;
  timestamp: string;
  emotionalData?: {
    currentEmotion: string;
    confidence: number;
    facialExpressions: {
      happy: number;
      sad: number;
      angry: number;
      surprised: number;
      neutral: number;
    };
  };
}

const Chat = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { messages, currentSession, emotionalData, isRecording } = useSelector((state: RootState) => state.chat);
  
  const [message, setMessage] = useState('');
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Start session when component mounts
    if (!currentSession) {
      dispatch({
        type: 'chat/startSession',
        payload: {
          participantIds: [user?.id],
          therapyType: user?.preferences?.therapyType || 'individual'
        }
      });

      // Add welcome message
      setTimeout(() => {
        const welcomeName = user?.preferences?.preferredName || user?.profile?.firstName;
        dispatch({
          type: 'chat/addMessage',
          payload: {
            sender: 'chatbot',
            content: `Hola ${welcomeName}, ¿cómo te sientes hoy? Estoy aquí para acompañarte en esta conversación. Puedes compartir conmigo lo que esté en tu mente.`
          }
        });
      }, 1000);
    }
  }, [dispatch, user, currentSession]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Simulate emotional analysis updates
    if (cameraEnabled) {
      const interval = setInterval(() => {
        const emotions = ['happy', 'sad', 'angry', 'surprised', 'neutral'];
        const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
        const confidence = Math.floor(Math.random() * 100);
        
        dispatch({
          type: 'chat/updateEmotionalData',
          payload: {
            currentEmotion: randomEmotion,
            confidence,
            facialExpressions: {
              happy: randomEmotion === 'happy' ? confidence : Math.floor(Math.random() * 30),
              sad: randomEmotion === 'sad' ? confidence : Math.floor(Math.random() * 30),
              angry: randomEmotion === 'angry' ? confidence : Math.floor(Math.random() * 30),
              surprised: randomEmotion === 'surprised' ? confidence : Math.floor(Math.random() * 30),
              neutral: randomEmotion === 'neutral' ? confidence : Math.floor(Math.random() * 30)
            }
          }
        });
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [cameraEnabled, dispatch]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const enableCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraEnabled(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('No se pudo acceder a la cámara. Por favor, verifica los permisos.');
    }
  };

  const disableCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraEnabled(false);
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    // Add user message
    dispatch({
      type: 'chat/addMessage',
      payload: {
        sender: 'patient',
        senderId: user?.id,
        content: message,
        emotionalData: cameraEnabled ? emotionalData : null
      }
    });

    const userMessage = message;
    setMessage('');
    setIsTyping(true);

    // Check for risk indicators
    const riskKeywords = ['no quiero vivir', 'estoy cansado de todo', 'ya no puedo más', 'quiero morir'];
    const hasRiskIndicators = riskKeywords.some(keyword => 
      userMessage.toLowerCase().includes(keyword.toLowerCase())
    );

    if (hasRiskIndicators) {
      // Generate alert
      dispatch({
        type: 'alerts/addAlert',
        payload: {
          patientId: user?.id,
          alertType: 'suicidal',
          severity: 'critical',
          content: userMessage,
          emotionalData: emotionalData
        }
      });
    }

    // Simulate chatbot response
    setTimeout(() => {
      setIsTyping(false);
      
      let botResponse = '';
      
      if (hasRiskIndicators) {
        botResponse = 'Entiendo que estás pasando por un momento muy difícil. Tus sentimientos son válidos y es importante que sepas que no estás solo/a. He notificado a tu psicólogo para que pueda brindarte el apoyo que necesitas. Mientras tanto, ¿puedes contarme más sobre cómo te sientes en este momento?';
      } else if (userMessage.toLowerCase().includes('ansiedad') || userMessage.toLowerCase().includes('ansioso')) {
        botResponse = 'Comprendo que la ansiedad puede ser muy abrumadora. Es normal sentirse así. ¿Puedes describirme qué situaciones específicas te generan más ansiedad?';
      } else if (userMessage.toLowerCase().includes('triste') || userMessage.toLowerCase().includes('tristeza')) {
        botResponse = 'La tristeza es una emoción válida y es importante permitirnos sentirla. ¿Hay algo específico que haya desencadenado estos sentimientos recientemente?';
      } else if (userMessage.toLowerCase().includes('trabajo') || userMessage.toLowerCase().includes('laboral')) {
        botResponse = 'El estrés laboral es muy común en estos tiempos. ¿Cómo sientes que tu trabajo está afectando otras áreas de tu vida?';
      } else {
        const responses = [
          'Entiendo lo que me compartes. ¿Puedes contarme más detalles sobre esa situación?',
          'Gracias por confiar en mí. ¿Cómo te hace sentir eso que me cuentas?',
          'Es importante que expreses estos sentimientos. ¿Desde cuándo experimentas esto?',
          'Comprendo tu perspectiva. ¿Has notado algún patrón en estas situaciones?',
          'Me parece muy valioso lo que compartes. ¿Qué crees que podría ayudarte en este momento?'
        ];
        botResponse = responses[Math.floor(Math.random() * responses.length)];
      }

      dispatch({
        type: 'chat/addMessage',
        payload: {
          sender: 'chatbot',
          content: botResponse
        }
      });
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getEmotionColor = (emotion: string) => {
    const colors = {
      happy: 'text-green-600',
      sad: 'text-blue-600',
      angry: 'text-red-600',
      surprised: 'text-yellow-600',
      neutral: 'text-gray-600'
    };
    return colors[emotion as keyof typeof colors] || 'text-gray-600';
  };

  const getEmotionEmoji = (emotion: string) => {
    const emojis = {
      happy: '😊',
      sad: '😢',
      angry: '😠',
      surprised: '😲',
      neutral: '😐'
    };
    return emojis[emotion as keyof typeof emojis] || '😐';
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <Card className="flex-1 flex flex-col">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-blue-600" />
                Chat Terapéutico
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Sesión Activa
                </Badge>
                {cameraEnabled && (
                  <Badge variant="secondary" className="gap-1">
                    <Eye className="h-3 w-3" />
                    Análisis Emocional
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((msg: ChatMessage, index: number) => (
                  <div
                    key={msg.id || index}
                    className={`flex ${msg.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg px-4 py-2 ${
                        msg.sender === 'patient'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <div className="flex items-center justify-between mt-2 text-xs opacity-70">
                        <span>
                          {new Date(msg.timestamp).toLocaleTimeString('es-ES', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                        {msg.emotionalData && (
                          <span className="ml-2">
                            {getEmotionEmoji(msg.emotionalData.currentEmotion)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-900 rounded-lg px-4 py-2">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Escribe tu mensaje aquí..."
                  className="flex-1"
                />
                <Button onClick={sendMessage} disabled={!message.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sidebar - Camera and Emotional Analysis */}
      <div className="w-80 space-y-4">
        {/* Camera Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5" />
              Reconocimiento Facial
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
              {cameraEnabled ? (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <CameraOff className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Cámara desactivada</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {!cameraEnabled ? (
                <Button onClick={enableCamera} className="flex-1 gap-2">
                  <Camera className="h-4 w-4" />
                  Activar Cámara
                </Button>
              ) : (
                <Button onClick={disableCamera} variant="outline" className="flex-1 gap-2">
                  <CameraOff className="h-4 w-4" />
                  Desactivar
                </Button>
              )}
            </div>

            {cameraEnabled && (
              <Alert>
                <Eye className="h-4 w-4" />
                <AlertDescription className="text-xs">
                  El análisis facial está activo. Tus expresiones se analizan para complementar la evaluación.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Emotional Analysis Card */}
        {cameraEnabled && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                Análisis Emocional
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-4xl mb-2">
                  {getEmotionEmoji(emotionalData.currentEmotion)}
                </div>
                <p className={`font-medium capitalize ${getEmotionColor(emotionalData.currentEmotion)}`}>
                  {emotionalData.currentEmotion === 'happy' ? 'Feliz' :
                   emotionalData.currentEmotion === 'sad' ? 'Triste' :
                   emotionalData.currentEmotion === 'angry' ? 'Enojado' :
                   emotionalData.currentEmotion === 'surprised' ? 'Sorprendido' :
                   'Neutral'}
                </p>
                <p className="text-sm text-gray-600">
                  Confianza: {emotionalData.confidence}%
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium">Expresiones Detectadas:</h4>
                {Object.entries(emotionalData.facialExpressions).map(([emotion, value]) => (
                  <div key={emotion} className="flex items-center justify-between text-sm">
                    <span className="capitalize">
                      {emotion === 'happy' ? 'Felicidad' :
                       emotion === 'sad' ? 'Tristeza' :
                       emotion === 'angry' ? 'Enojo' :
                       emotion === 'surprised' ? 'Sorpresa' :
                       'Neutral'}
                    </span>
                    <span className="text-gray-600">{value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Session Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Información de la Sesión</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <div className="flex justify-between">
              <span>Duración:</span>
              <span>{currentSession ? '15:30' : '00:00'}</span>
            </div>
            <div className="flex justify-between">
              <span>Mensajes:</span>
              <span>{messages.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Tipo:</span>
              <span className="capitalize">{user?.preferences?.therapyType || 'Individual'}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Chat;