import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { useNavigate } from 'react-router-dom';
import { Brain, Heart, Shield, Users } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">METAPSIS</h1>
          </div>
          <Button onClick={() => navigate('/login')} className="bg-blue-600 hover:bg-blue-700">
            Iniciar Sesión
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Bienvenido a <span className="text-blue-600">METAPSIS</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Tu plataforma de apoyo psicológico. Aquí podrás explorar tu bienestar emocional 
            y recibir retroalimentación inicial para tu proceso terapéutico mediante 
            cuestionarios interactivos y chatbot con reconocimiento facial.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => navigate('/login')}
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3"
            >
              Comenzar Evaluación
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-3"
            >
              Conocer Más
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            ¿Cómo funciona METAPSIS?
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nuestro sistema utiliza tecnología avanzada para complementar la labor de los psicólogos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl">Chatbot Inteligente</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Conversaciones adaptativas basadas en tus respuestas y estado emocional
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Reconocimiento Facial</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Análisis emocional en tiempo real mediante tecnología de reconocimiento facial
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-xl">Evaluación Segura</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Acceso rápido, cómodo y seguro a herramientas de evaluación emocional
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-orange-600" />
              </div>
              <CardTitle className="text-xl">Apoyo Profesional</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                Complementa la labor de psicólogos sin reemplazarlos, generando información útil
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Process Steps */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Tu proceso en METAPSIS
            </h3>
            <p className="text-lg text-gray-600">
              Un flujo simple y efectivo para tu bienestar emocional
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h4 className="text-xl font-semibold mb-2">Registro y Cuestionario</h4>
              <p className="text-gray-600">
                Completa tu registro y responde un cuestionario inicial personalizado (15-20 minutos)
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h4 className="text-xl font-semibold mb-2">Sesión con Chatbot</h4>
              <p className="text-gray-600">
                Interactúa con nuestro chatbot inteligente mientras analizamos tus emociones
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h4 className="text-xl font-semibold mb-2">Seguimiento Profesional</h4>
              <p className="text-gray-600">
                Recibe seguimiento de psicólogos profesionales basado en tu evaluación
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="bg-blue-600 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">
            ¿Listo para comenzar tu proceso de bienestar?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Únete a METAPSIS y da el primer paso hacia una mejor salud mental
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => navigate('/login')}
            className="text-lg px-8 py-3"
          >
            Iniciar Ahora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="text-xl font-bold">METAPSIS</span>
          </div>
          <p className="text-gray-400">
            Plataforma de apoyo psicológico - Complementando la labor profesional
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;