import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Alert, AlertDescription } from '../ui/alert';
import { RootState, mockUsers } from '../store/store';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';

interface LoginForm {
  email: string;
  password: string;
  role: 'patient' | 'psychologist' | 'admin';
}

interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  age: string;
  gender: 'male' | 'female' | 'other';
  birthDate: string;
  therapyType: 'individual' | 'couple';
}

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, isAuthenticated } = useSelector((state: RootState) => state.auth);
  
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState<LoginForm>({
    email: '',
    password: '',
    role: 'patient'
  });

  const [registerForm, setRegisterForm] = useState<RegisterForm>({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    age: '',
    gender: 'male',
    birthDate: '',
    therapyType: 'individual'
  });

  useEffect(() => {
    dispatch({ type: 'auth/loadUserFromStorage' });
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/app/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'auth/loginStart' });

    setTimeout(() => {
      const allUsers = [...mockUsers.patients, ...mockUsers.psychologists, ...mockUsers.admins];
      const user = allUsers.find(u => 
        u.email === loginForm.email && 
        u.password === loginForm.password &&
        u.role === loginForm.role
      );

      if (user) {
        dispatch({ type: 'auth/loginSuccess', payload: user });
      } else {
        dispatch({ type: 'auth/loginFailure', payload: 'Credenciales inválidas' });
      }
    }, 1000);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (registerForm.password !== registerForm.confirmPassword) {
      dispatch({ type: 'auth/loginFailure', payload: 'Las contraseñas no coinciden' });
      return;
    }

    dispatch({ type: 'auth/loginStart' });

    setTimeout(() => {
      const newUser = {
        id: Date.now().toString(),
        email: registerForm.email,
        password: registerForm.password,
        role: 'patient',
        profile: {
          firstName: registerForm.firstName,
          lastName: registerForm.lastName,
          age: parseInt(registerForm.age),
          gender: registerForm.gender,
          birthDate: registerForm.birthDate
        },
        preferences: {
          preferredName: registerForm.firstName,
          therapyType: registerForm.therapyType,
          chatbotGender: 'indiferente',
          communicationStyle: 'direct',
          timeSlots: ['morning']
        },
        status: 'active'
      };

      dispatch({ type: 'auth/loginSuccess', payload: newUser });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back to Home */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="mb-4 gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Button>

        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">M</span>
            </div>
            <CardTitle className="text-2xl">METAPSIS</CardTitle>
            <CardDescription>
              Accede a tu plataforma de apoyo psicológico
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Iniciar Sesión</TabsTrigger>
                <TabsTrigger value="register">Registrarse</TabsTrigger>
              </TabsList>

              {error && (
                <Alert className="mt-4 border-red-200 bg-red-50">
                  <AlertDescription className="text-red-800">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="role">Tipo de Usuario</Label>
                    <Select value={loginForm.role} onValueChange={(value: 'patient' | 'psychologist' | 'admin') => 
                      setLoginForm({ ...loginForm, role: value })
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="patient">Paciente</SelectItem>
                        <SelectItem value="psychologist">Psicólogo</SelectItem>
                        <SelectItem value="admin">Administrador</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Otros campos del formulario */}
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
