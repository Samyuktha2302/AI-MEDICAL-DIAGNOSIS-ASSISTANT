# 🚀 TeleMed AI - Deployment Guide

## 📋 Project Overview

TeleMed AI is a medical chatbot platform with:
- **Frontend**: React + TypeScript + Vite
- **Backend**: FastAPI + Python + Gemini AI
- **Features**: Medical chatbot, doctor recommendations, appointment booking, document analysis

## 🎯 Deployment Strategy

### **Frontend → Vercel**
- **Platform**: Vercel (Free tier available)
- **Build**: Static React app
- **Domain**: Custom domain support

### **Backend → Render**
- **Platform**: Render (Free tier available)
- **Runtime**: Python 3.11
- **Database**: File-based (doctors.xlsx)

## 🚀 Deployment Steps

### **Step 1: Deploy Backend to Render**

1. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Connect Repository**
   - Connect your GitHub repository
   - Select "New Web Service"

3. **Configure Backend Service**
   ```
   Name: telemed-ai-backend
   Environment: Python 3
   Build Command: cd backend && pip install -r requirements.txt
   Start Command: cd backend && python -m uvicorn main:app --host 0.0.0.0 --port $PORT
   ```

4. **Set Environment Variables**
   ```
   GEMINI_API_KEY=your_actual_gemini_api_key
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   SMTP_FROM=noreply@telemed.com
   DEFAULT_APPOINTMENT_EMAIL=admin@telemed.com
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Note the backend URL (e.g., `https://telemed-ai-backend.onrender.com`)

### **Step 2: Deploy Frontend to Vercel**

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**
   - Click "New Project"
   - Import your GitHub repository

3. **Configure Build Settings**
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

4. **Set Environment Variables**
   ```
   VITE_API_URL=https://your-backend-url.onrender.com
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment (2-3 minutes)
   - Get your frontend URL (e.g., `https://telemed-ai.vercel.app`)

## 🔧 Local Development

### **Backend**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

### **Frontend**
```bash
npm install
npm run dev
```

## 📊 Environment Variables

### **Backend (.env)**
```env
GEMINI_API_KEY=your_gemini_api_key_here
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=noreply@telemed.com
DEFAULT_APPOINTMENT_EMAIL=admin@telemed.com
```

### **Frontend (Vercel)**
```env
VITE_API_URL=https://your-backend-url.onrender.com
```

## 🎯 Production URLs

- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.onrender.com`
- **API Docs**: `https://your-backend.onrender.com/docs`

## 🔍 Testing Deployment

### **Test Backend**
```bash
curl https://your-backend.onrender.com/health
curl https://your-backend.onrender.com/doctors
```

### **Test Frontend**
- Visit your Vercel URL
- Test chatbot functionality
- Test document upload
- Test doctor recommendations

## 🚨 Troubleshooting

### **Backend Issues**
- Check Render logs for errors
- Verify environment variables
- Ensure Gemini API key is valid
  
### **Frontend Issues**
- Check Vercel build logs
- Verify API URL in environment variables
- Test API connectivity

### **Common Issues**
1. **CORS Errors**: Backend should allow frontend domain
2. **API Timeout**: Render free tier has cold starts
3. **File Upload**: Check file size limits

## 📈 Scaling

### **Render Paid Plans**
- Faster cold starts
- Better performance
- Custom domains

### **Vercel Pro**
- Better analytics
- Custom domains
- Team collaboration

## 🔐 Security Notes

- Never commit API keys to repository
- Use environment variables for secrets
- Enable HTTPS in production
- Regular security updates

## 📞 Support

For deployment issues:
1. Check platform documentation
2. Review error logs
3. Test locally first
4. Contact platform support if needed
