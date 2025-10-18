import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '..//ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '..//ui/textarea';
import { RadioGroup, RadioGroupItem } from '..//ui/radio-group';
import { Checkbox } from '..//ui/checkbox';
import { Progress } from '..//ui/progress';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

interface QuestionnaireResponses {
  preferredName: string;
  supportNeededDuration: string;
  personalPatterns: string[];
  reasonForSupport: string;
  affectOnLife: string;
  previousTherapy: string;
  therapyDoubts: string;
  chatbotGender: string;
  communicationStyle: string;
  timeSlots: string[];
  finalPreferredName: string;
  partnerPresence: string;
  partnerOpinion: string;
  relationshipType: string;
  relationshipChallenges: string[];
  jointGoals: string;
}

const Questionnaire = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState<QuestionnaireResponses>({
    // Información básica
    preferredName: user?.profile?.firstName || '',
    supportNeededDuration: '',
    personalPatterns: [],
    reasonForSupport: '',
    affectOnLife: '',
    previousTherapy: '',
    therapyDoubts: '',
    
    // Preferencias del chatbot
    chatbotGender: '',
    communicationStyle: '',
    
    // Horarios
    timeSlots: [],
    
    // Confirmación
    finalPreferredName: '',
    
    // Específico para parejas
    partnerPresence: '',
    partnerOpinion: '',
    relationshipType: '',
    relationshipChallenges: [],
    jointGoals: ''
  });

  const isCouple = user?.preferences?.therapyType === 'couple';
  
  const steps = [
    { title: 'Bienvenida', description: 'Información sobre el cuestionario' },
    { title: 'Información Personal', description: 'Datos básicos y preferencias' },
    { title: 'Necesidad de Apoyo', description: 'Tiempo y patrones personales' },
    { title: 'Motivación', description: 'Razones y experiencia previa' },
    ...(isCouple ? [{ title: 'Información de Pareja', description: 'Datos específicos de la relación' }] : []),
    { title: 'Preferencias del Chatbot', description: 'Configuración de interacción' },
    { title: 'Horarios', description: 'Disponibilidad para sesiones' },
    { title: 'Confirmación', description: 'Revisión final' }
  ];

  const totalSteps = steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // Save questionnaire responses
    console.log('Cuestionario completado:', responses);
    navigate('/app/chat');
  };

  const updateResponse = (key: keyof QuestionnaireResponses, value: string) => {
    setResponses(prev => ({ ...prev, [key]: value }));
  };

  const toggleArrayItem = (key: keyof QuestionnaireResponses, item: string) => {
    setResponses(prev => ({
      ...prev,
      [key]: (prev[key] as string[]).includes(item)
        ? (prev[key] as string[]).filter(i => i !== item)
        : [...(prev[key] as string[]), item]
    }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Bienvenida
        return (
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Bienvenido al Cuestionario Inicial</CardTitle>
              <CardDescription className="text-lg">
                Antes de comenzar tu interacción con el chatbot, necesitamos conocerte mejor
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-3">¿Qué puedes esperar?</h3>
                <ul className="space-y-2 text-blue-800">
                  <li>• Preguntas sobre tu bienestar emocional actual</li>
                  <li>• Configuración de tus preferencias de interacción</li>
                  <li>• Selección de horarios para futuras sesiones</li>
                  <li>• Una experiencia personalizada basada en tus respuestas</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-3">Información importante:</h3>
                <ul className="space-y-2 text-green-800">
                  <li>• <strong>Duración:</strong> Aproximadamente 15-20 minutos</li>
                  <li>• <strong>Privacidad:</strong> Toda tu información está protegida</li>
                  <li>• <strong>Recomendación:</strong> Busca un lugar tranquilo y sin distracciones</li>
                </ul>
              </div>

              <div className="text-center">
                <p className="text-gray-600 mb-4">
                  Tipo de terapia seleccionada: <strong>{isCouple ? 'Terapia de Pareja' : 'Terapia Individual'}</strong>
                </p>
              </div>
            </CardContent>
          </Card>
        );

      case 1: // Información Personal
        return (
          <Card>
            <CardHeader>
              <CardTitle>Información Personal</CardTitle>
              <CardDescription>
                Cuéntanos cómo prefieres ser tratado durante las sesiones
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="preferredName">¿Cómo te gustaría que te llamemos durante las sesiones?</Label>
                <Input
                  id="preferredName"
                  value={responses.preferredName}
                  onChange={(e) => updateResponse('preferredName', e.target.value)}
                  placeholder="Ej: Ana, Dr. García, etc."
                />
                <p className="text-sm text-gray-600">
                  Puedes usar tu nombre, un apodo, o cualquier forma que te haga sentir cómodo/a
                </p>
              </div>
            </CardContent>
          </Card>
        );

      case 2: // Necesidad de Apoyo
        return (
          <Card>
            <CardHeader>
              <CardTitle>Necesidad de Apoyo</CardTitle>
              <CardDescription>
                Ayúdanos a entender tu situación actual
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>¿Cuánto tiempo llevas sintiendo la necesidad de apoyo psicológico?</Label>
                <RadioGroup 
                  value={responses.supportNeededDuration} 
                  onValueChange={(value) => updateResponse('supportNeededDuration', value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="less_than_month" id="less_than_month" />
                    <Label htmlFor="less_than_month">Menos de un mes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="1_to_3_months" id="1_to_3_months" />
                    <Label htmlFor="1_to_3_months">Entre 1 y 3 meses</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="3_to_6_months" id="3_to_6_months" />
                    <Label htmlFor="3_to_6_months">Entre 3 y 6 meses</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="6_months_to_year" id="6_months_to_year" />
                    <Label htmlFor="6_months_to_year">Entre 6 meses y 1 año</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="more_than_year" id="more_than_year" />
                    <Label htmlFor="more_than_year">Más de un año</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <Label>¿Reconoces algún patrón o dificultad personal? (Selecciona todas las que apliquen)</Label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Problemas de alimentación',
                    'Adicciones',
                    'Relación con el cuerpo',
                    'Ansiedad',
                    'Depresión',
                    'Problemas de sueño',
                    'Estrés laboral',
                    'Relaciones interpersonales',
                    'Autoestima',
                    'Control de emociones'
                  ].map((pattern) => (
                    <div key={pattern} className="flex items-center space-x-2">
                      <Checkbox
                        id={pattern}
                        checked={responses.personalPatterns.includes(pattern)}
                        onCheckedChange={() => toggleArrayItem('personalPatterns', pattern)}
                      />
                      <Label htmlFor={pattern} className="text-sm">{pattern}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 3: // Motivación
        return (
          <Card>
            <CardHeader>
              <CardTitle>Motivación y Experiencia</CardTitle>
              <CardDescription>
                Comparte más sobre tu búsqueda de apoyo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="reasonForSupport">¿Cuál es el principal motivo por el que buscas apoyo psicológico?</Label>
                <Textarea
                  id="reasonForSupport"
                  value={responses.reasonForSupport}
                  onChange={(e) => updateResponse('reasonForSupport', e.target.value)}
                  placeholder="Describe brevemente qué te motivó a buscar ayuda..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="affectOnLife">¿Cómo está afectando esta situación tu vida diaria?</Label>
                <Textarea
                  id="affectOnLife"
                  value={responses.affectOnLife}
                  onChange={(e) => updateResponse('affectOnLife', e.target.value)}
                  placeholder="Ej: trabajo, relaciones, sueño, actividades diarias..."
                  rows={4}
                />
              </div>

              <div className="space-y-4">
                <Label>¿Has tenido experiencia previa con terapia psicológica?</Label>
                <RadioGroup 
                  value={responses.previousTherapy} 
                  onValueChange={(value) => updateResponse('previousTherapy', value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes_helpful" id="yes_helpful" />
                    <Label htmlFor="yes_helpful">Sí, y fue útil</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes_not_helpful" id="yes_not_helpful" />
                    <Label htmlFor="yes_not_helpful">Sí, pero no fue muy útil</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="no" />
                    <Label htmlFor="no">No, es mi primera vez</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="therapyDoubts">¿Tienes alguna duda o preocupación sobre iniciar este proceso?</Label>
                <Textarea
                  id="therapyDoubts"
                  value={responses.therapyDoubts}
                  onChange={(e) => updateResponse('therapyDoubts', e.target.value)}
                  placeholder="Comparte cualquier inquietud que tengas..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        );

      case (isCouple ? 4 : 10): // Información de Pareja (solo si es terapia de pareja)
        if (!isCouple) return null;
        return (
          <Card>
            <CardHeader>
              <CardTitle>Información de la Relación</CardTitle>
              <CardDescription>
                Cuéntanos sobre tu relación de pareja
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>¿Está tu pareja contigo en este momento?</Label>
                <RadioGroup 
                  value={responses.partnerPresence} 
                  onValueChange={(value) => updateResponse('partnerPresence', value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="partner_yes" />
                    <Label htmlFor="partner_yes">Sí, está conmigo</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="partner_no" />
                    <Label htmlFor="partner_no">No, estoy solo/a</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="relationshipType">¿Qué tipo de relación tienen?</Label>
                <RadioGroup 
                  value={responses.relationshipType} 
                  onValueChange={(value) => updateResponse('relationshipType', value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dating" id="dating" />
                    <Label htmlFor="dating">Noviazgo</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="engaged" id="engaged" />
                    <Label htmlFor="engaged">Compromiso</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="married" id="married" />
                    <Label htmlFor="married">Matrimonio</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="civil_union" id="civil_union" />
                    <Label htmlFor="civil_union">Unión civil</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <Label>¿Cuáles son los principales desafíos en su relación? (Selecciona todas las que apliquen)</Label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Comunicación',
                    'Confianza',
                    'Intimidad',
                    'Finanzas',
                    'Familia política',
                    'Diferencias de valores',
                    'Celos',
                    'Tiempo juntos',
                    'Responsabilidades domésticas',
                    'Planes de futuro'
                  ].map((challenge) => (
                    <div key={challenge} className="flex items-center space-x-2">
                      <Checkbox
                        id={challenge}
                        checked={responses.relationshipChallenges.includes(challenge)}
                        onCheckedChange={() => toggleArrayItem('relationshipChallenges', challenge)}
                      />
                      <Label htmlFor={challenge} className="text-sm">{challenge}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="jointGoals">¿Cuáles son sus metas conjuntas para esta terapia?</Label>
                <Textarea
                  id="jointGoals"
                  value={responses.jointGoals}
                  onChange={(e) => updateResponse('jointGoals', e.target.value)}
                  placeholder="Describe qué esperan lograr juntos..."
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        );

      case (isCouple ? 5 : 4): // Preferencias del Chatbot
        return (
          <Card>
            <CardHeader>
              <CardTitle>Preferencias del Chatbot</CardTitle>
              <CardDescription>
                Personaliza tu experiencia de interacción
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>¿Qué género prefieres para el chatbot?</Label>
                <RadioGroup 
                  value={responses.chatbotGender} 
                  onValueChange={(value) => updateResponse('chatbotGender', value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male">Masculino</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female">Femenino</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="neutral" id="neutral" />
                    <Label htmlFor="neutral">Indiferente</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <Label>¿Cómo describes tu forma de comunicación personal?</Label>
                <RadioGroup 
                  value={responses.communicationStyle} 
                  onValueChange={(value) => updateResponse('communicationStyle', value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="direct" id="direct" />
                    <Label htmlFor="direct">Directa - Me gusta ir al grano</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="need_time" id="need_time" />
                    <Label htmlFor="need_time">Necesito tiempo para procesar emociones</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="better_writing" id="better_writing" />
                    <Label htmlFor="better_writing">Me expreso mejor por escrito</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="get_blocked" id="get_blocked" />
                    <Label htmlFor="get_blocked">A veces me bloqueo y no sé cómo expresarme</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        );

      case (isCouple ? 6 : 5): // Horarios
        return (
          <Card>
            <CardHeader>
              <CardTitle>Horarios Preferidos</CardTitle>
              <CardDescription>
                Selecciona las franjas horarias que mejor se adapten a tu disponibilidad
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>¿En qué horarios prefieres tener tus sesiones? (Puedes seleccionar múltiples opciones)</Label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="morning"
                      checked={responses.timeSlots.includes('morning')}
                      onCheckedChange={() => toggleArrayItem('timeSlots', 'morning')}
                    />
                    <Label htmlFor="morning" className="flex flex-col">
                      <span className="font-medium">Mañana</span>
                      <span className="text-sm text-gray-600">8:30 - 13:00</span>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="afternoon"
                      checked={responses.timeSlots.includes('afternoon')}
                      onCheckedChange={() => toggleArrayItem('timeSlots', 'afternoon')}
                    />
                    <Label htmlFor="afternoon" className="flex flex-col">
                      <span className="font-medium">Mediodía</span>
                      <span className="text-sm text-gray-600">13:00 - 18:00</span>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="evening"
                      checked={responses.timeSlots.includes('evening')}
                      onCheckedChange={() => toggleArrayItem('timeSlots', 'evening')}
                    />
                    <Label htmlFor="evening" className="flex flex-col">
                      <span className="font-medium">Tarde/Noche</span>
                      <span className="text-sm text-gray-600">18:00 - 22:00</span>
                    </Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case (isCouple ? 7 : 6): // Confirmación
        return (
          <Card>
            <CardHeader>
              <CardTitle>Confirmación Final</CardTitle>
              <CardDescription>
                Última pregunta antes de comenzar con el chatbot
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="finalPreferredName">
                  Confirma: ¿Cómo quieres que te llame el chatbot durante las interacciones?
                </Label>
                <Input
                  id="finalPreferredName"
                  value={responses.finalPreferredName || responses.preferredName}
                  onChange={(e) => updateResponse('finalPreferredName', e.target.value)}
                  placeholder="Nombre preferido para las sesiones"
                />
              </div>

              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  ¡Perfecto! Ya estás listo/a
                </h3>
                <p className="text-green-800">
                  Has completado el cuestionario inicial. El chatbot utilizará toda esta información 
                  para personalizar tu experiencia y brindarte el mejor apoyo posible.
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-3">¿Qué sigue?</h3>
                <ul className="space-y-2 text-blue-800">
                  <li>• Comenzarás tu primera sesión con el chatbot</li>
                  <li>• Se activará el reconocimiento facial para análisis emocional</li>
                  <li>• Recibirás un saludo personalizado: "Hola {responses.finalPreferredName || responses.preferredName}, ¿cómo te sientes hoy?"</li>
                  <li>• El sistema generará reportes para tu psicólogo asignado</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Cuestionario Inicial</h1>
          <span className="text-sm text-gray-600">
            Paso {currentStep + 1} de {totalSteps}
          </span>
        </div>
        
        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-xs text-gray-600">
            <span>{steps[currentStep]?.title}</span>
            <span>{Math.round(progress)}% completado</span>
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="min-h-[500px]">
        {renderStep()}
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 0}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Anterior
        </Button>

        {currentStep === totalSteps - 1 ? (
          <Button onClick={handleComplete} className="gap-2">
            Completar Cuestionario
            <CheckCircle className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleNext} className="gap-2">
            Siguiente
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default Questionnaire;