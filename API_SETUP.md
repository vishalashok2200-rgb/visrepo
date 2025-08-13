# API Setup Guide for MediConnect AI

This guide will help you set up the API integration for the MediConnect AI telemedicine application.

## 🚀 Quick Setup

### 1. **Get Your OpenRouter API Key**

1. Visit [OpenRouter Platform](https://openrouter.ai/)
2. Sign up or log in to your account
3. Go to "API Keys" section
4. Click "Create new secret key"
5. Copy your API key (it starts with `sk-`)

### 2. **Configure the API Key**

Open `config.js` and replace the placeholder:

```javascript
// In config.js, line 4
API_KEY: 'your-openrouter-api-key-here', // Replace with your actual API key
```

**Change to:**
```javascript
API_KEY: 'sk-your-actual-api-key-here',
```

### 3. **Test the Setup**

1. Open `index.html` in your browser
2. Go to the symptom input page
3. Enter symptoms and click "Analyse Symptoms"
4. Check the browser console for API status messages

## 🔧 Configuration Options

### **API Endpoints**

The app supports multiple API endpoints. You can switch between them in `config.js`:

#### **OpenRouter (Default)**
```javascript
API_BASE_URL: 'https://openrouter.ai/api/v1/chat/completions'
```

#### **Alternative: RapidAPI Symptom Checker**
```javascript
// Uncomment and configure in config.js
RAPID_API_URL: 'https://symptom-checker.p.rapidapi.com/analyze'
```

### **API Settings**

You can customize these settings in `config.js`:

```javascript
// Request timeout (30 seconds)
REQUEST_TIMEOUT: 30000,

// Maximum retry attempts
MAX_RETRIES: 3,

// Model to use (OpenRouter format)
model: "openai/gpt-3.5-turbo"
```

## 📊 API Response Format

The API expects responses in this JSON format:

```json
{
    "riskLevel": "low|moderate|high",
    "probableCauses": ["cause1", "cause2", "cause3"],
    "precautions": ["precaution1", "precaution2", "precaution3"],
    "homeRemedies": ["remedy1", "remedy2", "remedy3"],
    "recommendedSpecialist": "general|cardiology|neurology|dermatology|pediatrics|orthopedics",
    "urgency": "immediate|within_24_hours|within_week|routine"
}
```

## 🔒 Security Best Practices

### **Environment Variables (Recommended)**

For production, use environment variables instead of hardcoding API keys:

1. **Create a `.env` file:**
```env
OPENROUTER_API_KEY=sk-your-actual-api-key-here
```

2. **Update `config.js`:**
```javascript
API_KEY: process.env.OPENROUTER_API_KEY || 'your-openrouter-api-key-here',
```

3. **Use a local server with environment support:**
```bash
# Install dotenv
npm install dotenv

# Create server.js
const express = require('express');
require('dotenv').config();
const app = express();
app.use(express.static('.'));
app.listen(3000);
```

### **API Key Security**

- ✅ Store API keys in environment variables
- ✅ Never commit API keys to version control
- ✅ Use API key rotation
- ✅ Monitor API usage
- ❌ Don't expose API keys in client-side code
- ❌ Don't share API keys publicly

## 🧪 Testing the API

### **Test Symptoms**

Try these sample symptoms to test different risk levels:

#### **High Risk (Emergency)**
```
"I have severe chest pain and shortness of breath"
```

#### **Moderate Risk**
```
"I have a severe headache with sensitivity to light for the past 2 days"
```

#### **Low Risk**
```
"I feel tired and have mild stomach discomfort"
```

### **API Status Indicators**

The app shows API status in the browser console:
- 🟢 `✅ Analysis completed` - API working
- 🟡 `⚠️ Attempt X failed` - Retrying
- 🔴 `❌ Analysis failed` - API error

## 🔄 Fallback System

If the API fails, the app automatically falls back to mock analysis:

1. **API Error Detection**
2. **Automatic Fallback**
3. **User Notification**
4. **Graceful Degradation**

## 📈 Monitoring & Analytics

### **API Usage Tracking**

Monitor your API usage:

```javascript
// Check usage stats
const stats = await apiService.getUsageStats();
console.log('API Usage:', stats);
```

### **Error Logging**

All API errors are logged to console:
```javascript
console.error('❌ Analysis failed:', error.message);
```

## 🛠️ Troubleshooting

### **Common Issues**

#### **"API key is not configured"**
- Check `config.js` line 4
- Ensure API key is properly set
- Verify no extra spaces or quotes

#### **"Network error"**
- Check internet connection
- Verify API endpoint is accessible
- Check firewall settings

#### **"Rate limit exceeded"**
- Wait a few minutes
- Check OpenRouter usage dashboard
- Consider upgrading API plan

#### **"Invalid API key"**
- Verify API key format (starts with `sk-`)
- Check if key is active in OpenRouter dashboard
- Ensure no extra characters

### **Debug Mode**

Enable debug logging in `config.js`:

```javascript
// Add to config.js
DEBUG: true,
```

## 💰 Cost Management

### **OpenRouter Pricing (as of 2024)**

- **GPT-3.5-turbo**: $0.002 per 1K tokens
- **GPT-4**: $0.03 per 1K tokens (input), $0.06 per 1K tokens (output)

### **Cost Optimization**

1. **Use GPT-3.5-turbo** for most cases
2. **Limit max_tokens** to 500
3. **Implement caching** for similar symptoms
4. **Monitor usage** regularly

### **Usage Monitoring**

```javascript
// Check current usage
const usage = await apiService.getUsageStats();
console.log('Current usage:', usage);
```

## 🚀 Production Deployment

### **Environment Setup**

1. **Set environment variables:**
```bash
export OPENROUTER_API_KEY="sk-your-key-here"
```

2. **Use HTTPS** for production
3. **Implement rate limiting**
4. **Add error monitoring**
5. **Set up logging**

### **Recommended Hosting**

- **Vercel** - Easy deployment with environment variables
- **Netlify** - Static hosting with serverless functions
- **AWS S3 + CloudFront** - Scalable static hosting
- **GitHub Pages** - Free hosting (use environment variables)

## 📞 Support

### **Getting Help**

1. **Check browser console** for error messages
2. **Verify API key** in OpenRouter dashboard
3. **Test with simple symptoms** first
4. **Check network connectivity**

### **Useful Links**

- [OpenRouter API Documentation](https://openrouter.ai/docs)
- [OpenRouter Pricing](https://openrouter.ai/pricing)
- [OpenRouter Usage Dashboard](https://openrouter.ai/keys)

## 🔄 Updates & Maintenance

### **Regular Tasks**

1. **Monitor API usage** monthly
2. **Update API keys** if needed
3. **Check for API changes** quarterly
4. **Review error logs** weekly

### **Version Updates**

When updating the app:
1. **Backup current config**
2. **Test with new version**
3. **Update API endpoints** if needed
4. **Verify all features work**

---

**⚠️ Important Disclaimer:** This setup guide is for development and testing purposes. For production medical applications, ensure compliance with healthcare regulations and data privacy laws.
