# 🎓 Learning Resources & Deployment Guide

## 📚 Learning Resources

### Frontend Development

#### Next.js & React

- [Next.js Official Docs](https://nextjs.org/docs)
- [React Official Docs](https://react.dev)
- [Next.js Learn](https://nextjs.org/learn)
- [React Tutorial](https://react.dev/learn)

#### TypeScript

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TypeScript for React](https://www.typescriptlang.org/docs/handbook/react.html)

#### Styling

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com)
- [Headless UI](https://headlessui.com)

#### State Management

- [Zustand](https://github.com/pmndrs/zustand)
- [Zustand Examples](https://github.com/pmndrs/zustand/tree/main/examples)

### Backend Development

#### Node.js & Express

- [Node.js Official Docs](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)

#### Database

- [MongoDB Documentation](https://docs.mongodb.com/)
- [MongoDB University](https://university.mongodb.com/)
- [Mongoose Guide](https://mongoosejs.com/)

#### Authentication

- [JWT Introduction](https://jwt.io/introduction)
- [bcrypt npm package](https://www.npmjs.com/package/bcrypt)
- [NextAuth.js](https://next-auth.js.org/)

### Testing & Quality

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Cypress Guide](https://docs.cypress.io/)
- [ESLint Rules](https://eslint.org/docs/rules/)

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended for Next.js)

**Pros:**

- Seamless Next.js integration
- Zero-config deployment
- Automatic HTTPS
- Global CDN
- Environment variables management

**Steps:**

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. Configure environment variables
6. Click "Deploy"

**Configuration:**

```
Framework: Next.js
Node version: 18.x
```

### Option 2: Netlify

**Steps:**

1. Build locally: `npm run build`
2. Go to [Netlify](https://netlify.com)
3. Connect GitHub repository
4. Set build command: `npm run build`
5. Set publish directory: `.next`
6. Deploy

### Option 3: Railway

**Steps:**

1. Create account on [Railway](https://railway.app)
2. Create new project
3. Select GitHub repository
4. Configure environment variables
5. Deploy

### Option 4: Self-Hosted (Docker)

**Dockerfile:**

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

**Deploy steps:**

1. Build image: `docker build -t undangan .`
2. Run container: `docker run -p 3000:3000 undangan`

### Option 5: AWS

**Using Amplify:**

1. Go to AWS Amplify
2. Connect GitHub
3. Authorize
4. Select repository
5. Configure build settings
6. Deploy

---

## 📋 Pre-Deployment Checklist

### Code Quality

- [ ] No console.log() statements (except logging)
- [ ] No TypeScript errors: `npx tsc --noEmit`
- [ ] No linting errors: `npm run lint`
- [ ] All imports resolved
- [ ] No unused variables

### Environment Setup

- [ ] Update `.env.local` with production values
- [ ] Set `NEXT_PUBLIC_BASE_URL` correctly
- [ ] Configure API endpoints
- [ ] Setup database connection
- [ ] Configure email service

### Security

- [ ] Change JWT_SECRET to strong value
- [ ] Change database passwords
- [ ] Enable HTTPS
- [ ] Setup CORS properly
- [ ] Validate all user inputs
- [ ] Sanitize outputs

### Performance

- [ ] Optimize images
- [ ] Minimize bundle size: `npm run build`
- [ ] Check build size
- [ ] Enable compression
- [ ] Setup CDN for static files

### Testing

- [ ] Test all pages in production build
- [ ] Test responsive design
- [ ] Test on different browsers
- [ ] Test API endpoints
- [ ] Test form submissions

### Documentation

- [ ] Update README with production URLs
- [ ] Document API endpoints
- [ ] Update environment variables doc
- [ ] Document deployment process
- [ ] Create runbook for common issues

---

## 🔧 Production Environment Variables

```
# Application
NEXT_PUBLIC_BASE_URL=https://undangan-digital.com
API_URL=https://api.undangan-digital.com
NODE_ENV=production

# Database
DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/undangan

# Authentication
JWT_SECRET=your_very_long_secret_key_here_min_32_chars
JWT_EXPIRY=7d

# Email Service
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your_app_password

# Storage
STORAGE_TYPE=aws
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_S3_BUCKET=

# Monitoring
SENTRY_DSN=
LOG_LEVEL=error

# Payment (Optional)
MIDTRANS_SERVER_KEY=
MIDTRANS_CLIENT_KEY=
STRIPE_SECRET_KEY=
STRIPE_PUBLIC_KEY=
```

---

## 📊 Monitoring & Analytics

### Tools to Setup

1. **Error Tracking**

   - [Sentry](https://sentry.io)
   - Setup: Install `@sentry/nextjs`, add init code

2. **Analytics**

   - [Google Analytics](https://analytics.google.com)
   - [Vercel Analytics](https://vercel.com/analytics)

3. **Uptime Monitoring**

   - [Uptimerobot](https://uptimerobot.com)
   - [Pingdom](https://www.pingdom.com)

4. **Performance Monitoring**
   - [New Relic](https://newrelic.com)
   - [DataDog](https://www.datadoghq.com)

### Setup Google Analytics

```tsx
// pages/_app.tsx
import { useEffect } from "react";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", "GA_ID");

    const handleRouteChange = (url) => {
      gtag("event", "page_view", { page_path: url });
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => router.events.off("routeChangeComplete", handleRouteChange);
  }, [router.events]);

  return <Component {...pageProps} />;
}
```

---

## 🔐 SSL/TLS Certificate

### Automatic (Recommended)

- **Vercel**: Automatic
- **Netlify**: Automatic
- **AWS**: Use ACM
- **Railway**: Automatic

### Manual

- Use [Let's Encrypt](https://letsencrypt.org)
- Or buy from [Namecheap](https://www.namecheap.com/), [GoDaddy](https://www.godaddy.com)

---

## 📧 Email Service Setup

### Gmail

1. Enable 2FA on Gmail
2. Generate app password
3. Use in `.env.local`:

```
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your_app_password
```

### SendGrid

1. Create SendGrid account
2. Get API key
3. Use `SendGrid` npm package

### AWS SES

1. Setup AWS account
2. Verify email address
3. Get credentials

---

## 💾 Database Backups

### MongoDB Atlas (Recommended)

- Automatic backups included
- Point-in-time restore
- No setup needed

### Manual Backup

```bash
# Backup
mongodump --uri "mongodb+srv://..." --archive > backup.archive

# Restore
mongorestore --uri "mongodb+srv://..." --archive backup.archive
```

---

## 🚨 Common Issues & Solutions

### Issue: Build fails on Vercel

**Solution:**

```bash
# Check locally first
npm run build

# Check environment variables in Vercel dashboard
```

### Issue: Database connection timeout

**Solution:**

- Check connection string
- Verify IP whitelisting
- Check database status

### Issue: Images not loading

**Solution:**

- Check image URLs
- Verify S3 permissions
- Check CDN configuration

### Issue: Slow API response

**Solution:**

- Add database indexes
- Implement caching
- Check database load

---

## 📈 Scaling Strategies

### Phase 1: Initial Launch

- Single database instance
- Vercel/Netlify for frontend
- Basic monitoring
- Simple email service

### Phase 2: Growth

- Database replication
- Redis caching
- CDN for static files
- Advanced monitoring

### Phase 3: Scale

- Microservices architecture
- Database sharding
- Multiple regions
- Advanced security

---

## 🎯 Success Metrics to Track

- **Uptime**: Target 99.9%
- **Response Time**: < 200ms
- **Error Rate**: < 0.1%
- **Page Load**: < 3s
- **User Growth**: Track monthly
- **Feature Adoption**: Monitor usage

---

## 📝 Maintenance Schedule

### Daily

- [ ] Monitor error logs
- [ ] Check uptime
- [ ] Monitor database performance

### Weekly

- [ ] Review analytics
- [ ] Check backups
- [ ] Update dependencies

### Monthly

- [ ] Security audit
- [ ] Performance review
- [ ] User feedback analysis

### Quarterly

- [ ] Full system review
- [ ] Planning new features
- [ ] Update documentation

---

## 🎓 Recommended Courses

1. **Next.js**

   - Next.js 13 Masterclass - Udemy
   - Next.js Official Course - Vercel

2. **MongoDB**

   - MongoDB Basics - MongoDB University
   - MongoDB for Node.js Developers

3. **DevOps/Deployment**
   - Docker for Developers
   - Kubernetes Basics

---

## 📞 Getting Help

### Community Resources

- [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)
- [GitHub Discussions](https://github.com/vercel/next.js/discussions)
- [Reddit r/nextjs](https://reddit.com/r/nextjs)
- [Discord Communities](https://discordapp.com)

### Official Support

- [Vercel Support](https://vercel.com/support)
- [MongoDB Support](https://www.mongodb.com/support)
- [Next.js GitHub](https://github.com/vercel/next.js/issues)

---

## 🎉 Deployment Checklist

- [ ] Code review completed
- [ ] All tests passing
- [ ] Environment variables set
- [ ] Database backed up
- [ ] SSL certificate ready
- [ ] Monitoring setup
- [ ] Backups automated
- [ ] Team trained
- [ ] Documentation updated
- [ ] Launch announcement ready

---

**Remember**: Start with basic deployment, add monitoring, then scale as needed.

**Good Luck! 🚀**
