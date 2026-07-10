'use client';

import LoginImg from '@/public/login-img/login.jpg';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Box, Button, Checkbox, FormControlLabel, IconButton, InputAdornment, TextField, Typography, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from '@mui/material';
import CircularProgress from "@mui/material/CircularProgress";
import { useFormik } from 'formik';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { toast } from "react-toastify";
import { LoginFormValues, loginSchema } from './common/validations';
import { keyframes } from '@mui/system';

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const users = [
  {
    employeeId: 'EMP001',
    email: 'mohammadazhan0099@gmail.com',
    password: 'Password@123',
  },
  {
    employeeId: 'EMP002',
    email: 'yashwin@example.com',
    password: 'Secure@456',
  },
];

interface LoginPageProps {
  onLoginSuccess?: () => void;
}

const LoginPage = ({ onLoginSuccess }: LoginPageProps = {}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotModalOpen, setForgotPasswordOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const router = useRouter();

  const formik = useFormik<LoginFormValues>({
    initialValues: {
      identifier: '',
      password: '',
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setLoading(true);

      await Promise.resolve();

      const user = users.find(
        (u) =>
          (u.email === values.identifier ||
            u.employeeId === values.identifier) &&
          u.password === values.password
      );
      if (user) {
        if (remember) {
          localStorage.setItem('rememberedUser', values.identifier);
        } else {
          localStorage.removeItem('rememberedUser');
        }
        localStorage.setItem('isLoggedIn', 'true');
        window.dispatchEvent(new Event('authChange'));
        toast.success("Login successful");

        setTimeout(() => {
          if (onLoginSuccess) {
            onLoginSuccess();
          } else {
            router.replace('/');
          }
        }, 1000);
      } else {
        toast.error("Invalid credentials");
      }
      setLoading(false);
    },
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('rememberedUser');
    if (savedUser) {
      formik.setFieldValue('identifier', savedUser);
      setRemember(true);
    }
  }, []);

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        height: '100vh', 
        width: '100vw',
        overflow: 'hidden',
        bgcolor: '#fff',
      }}
    >
     
      <Box
        sx={{
          flex: { xs: 0, md: 1 },
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          bgcolor: '#0f172a',
          position: 'relative',
          color: '#fff',
          p: 8,
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 500, animation: `${fadeUp} 0.8s ease-out` }}>
          <Typography
            sx={{ 
              textAlign: 'center',
              fontWeight: 800,
              fontSize: '3rem',
              letterSpacing: '-1px',
            }}
          >
            Optechcular
          </Typography>
        
          {/* <Typography 
            sx={{ 
              mt: 1, 
              fontSize: '1.25rem',
              fontWeight: 400,
              color: '#94a3b8',
            }}
          >
            ERP Management System
          </Typography> */}
          
          <Box
            sx={{
              mt: 6,
              width: '100%',
              height: 360,
              borderRadius: 4,
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
              position: 'relative',
            }}
          >
            <Image
              src={LoginImg}
              alt="ERP Interface"
              priority
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </Box>
        </Box>
      </Box>

     
      <Box 
        sx={{ 
          flex: 1, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          p: { xs: 4, sm: 8, md: 12 },
          bgcolor: '#fff',
        }}
      >
        <Box 
          sx={{ 
            width: '100%', 
            maxWidth: 440,
            animation: `${fadeUp} 0.6s ease-out`
          }}
        >
          <Box sx={{ mb: 5 }}>
            <Typography 
              variant="h3"
              sx={{ 
                fontWeight: 800, 
                color: "#0f172a",
                letterSpacing: '-1px',
                mb: 1
              }}
            >
              Welcome back
            </Typography>
            <Typography sx={{ color: '#64748b', fontSize: '1.1rem' }}>
              Enter your details to access your account.
            </Typography>
          </Box>

          <form onSubmit={formik.handleSubmit}>
            <TextField
              fullWidth
              label="Employee ID or Email"
              margin="normal"
              name="identifier"
              value={formik.values.identifier}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.identifier && !!formik.errors.identifier}
              helperText={
                formik.touched.identifier ? formik.errors.identifier : undefined
              }
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  backgroundColor: '#f8fafc',
                  '& fieldset': { borderColor: '#e2e8f0' },
                  '&:hover fieldset': { borderColor: '#cbd5e1' },
                  '&.Mui-focused fieldset': { borderColor: '#3b82f6', borderWidth: '2px' },
                }
              }}
            />
  
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              margin="normal"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && !!formik.errors.password}
              helperText={
                formik.touched.password ? formik.errors.password : undefined
              }
              sx={{
                mb: 1,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  backgroundColor: '#f8fafc',
                  '& fieldset': { borderColor: '#e2e8f0' },
                  '&:hover fieldset': { borderColor: '#cbd5e1' },
                  '&.Mui-focused fieldset': { borderColor: '#3b82f6', borderWidth: '2px' },
                },
                '& input::-ms-reveal': { display: 'none' },
                '& input::-ms-clear': { display: 'none' },
              }}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOff sx={{ color: '#94a3b8' }} /> : <Visibility sx={{ color: '#94a3b8' }} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
  
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, mt: 1 }}>
              <FormControlLabel
                control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} sx={{ color: '#cbd5e1', '&.Mui-checked': { color: '#3b82f6' } }} />}
                label={<Typography sx={{ color: '#64748b', fontSize: '0.95rem' }}>Remember me</Typography>}
              />
              <Typography onClick={() => setForgotPasswordOpen(true)} sx={{ cursor: 'pointer', color: '#3b82f6', fontWeight: 600, fontSize: '0.95rem', '&:hover': { color: '#2563eb' } }}>
                Forgot Password?
              </Typography>
            </Box>
  
            <Button
              type='submit'
              fullWidth
              variant="contained"
              disabled={!formik.values.identifier || !formik.values.password || loading}
              sx={{ 
                py: 1.8, 
                borderRadius: '12px',
                fontSize: '1.05rem',
                fontWeight: 600,
                textTransform: 'none',
                bgcolor: '#3b82f6',
                boxShadow: '0 4px 14px 0 rgba(59, 130, 246, 0.39)',
                '&:hover': {
                  bgcolor: '#2563eb',
                  boxShadow: '0 6px 20px rgba(59, 130, 246, 0.23)',
                }
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Sign in to account"}
            </Button>
          </form>
        </Box>
      </Box>

     
      <Dialog 
        open={forgotModalOpen} 
        onClose={() => setForgotPasswordOpen(false)}
        sx={{
          '& .MuiDialog-paper': { borderRadius: 3, p: 1 }
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: '#0f172a' }}>Reset Password</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2, color: '#64748b' }}>
            Enter your email address and we'll send you a link to reset your password.
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            label="Email Address"
            type="email"
            fullWidth
            variant="outlined"
            value={forgotEmail}
            onChange={(e) => setForgotEmail(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
              }
            }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setForgotPasswordOpen(false)} sx={{ color: '#64748b', textTransform: 'none', fontWeight: 600 }}>
            Cancel
          </Button>
          <Button 
            onClick={() => {
              if (!forgotEmail) return toast.error("Please enter your email");
              toast.success("Password reset link sent!");
              setForgotPasswordOpen(false);
              setForgotEmail('');
            }} 
            variant="contained" 
            sx={{ 
              bgcolor: '#3b82f6', 
              textTransform: 'none', 
              fontWeight: 600,
              borderRadius: '8px',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#2563eb', boxShadow: 'none' } 
            }}
          >
            Send Link
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default LoginPage;
