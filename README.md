# আশার আলো মানবিক ফাউন্ডেশন (Ashar Alo Humanitarian Foundation)

মানবিক ত্রাণ, স্বচ্ছ আর্থিক লেজার, তাৎক্ষণিক অনুদান রশিদ যাচাই এবং মাঠপর্যায়ের স্বেচ্ছাসেবক ব্যবস্থাপনার জন্য পূর্ণাঙ্গ ওয়েব ও মোবাইল (PWA) প্ল্যাটফর্ম।

---

## ১. গিটহাব পেজেস (GitHub Pages)-এর মাধ্যমে বিনামূল্যে প্রকাশ করার ধাপ

এই প্রজেক্টে আগে থেকেই অটোমেটেড **GitHub Actions** ওয়ার্কফ্লো (`.github/workflows/deploy-pages.yml`) এবং রিলেটিভ অ্যাসেট পাথ সেট করা আছে।

### ধাপ ১: প্রজেক্ট ফাইলগুলো ডাউনলোড করে গিটহাবে আপলোড করুন
১. আপনার প্রজেক্ট ফোল্ডারে টার্মিনাল খুলে নিচের কমান্ডগুলো চালান (প্রথমবার হলে):

```bash
git init
git add .
git commit -m "Initial commit: Ashar Alo Humanitarian Foundation portal"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

*(অথবা GitHub ওয়েবসাইটে গিয়ে **New Repository** তৈরি করে **uploading an existing file** অপশনের মাধ্যমে ফাইলগুলো আপলোড করতে পারেন।)*

### ধাপ ২: GitHub Pages চালু করুন
১. আপনার GitHub Repository-তে গিয়ে উপরের **Settings** ট্যাবে ক্লিক করুন।
২. বাম পাশের মেনু থেকে **Pages** অপশনে যান।
৩. **Build and deployment → Source** ড্রপডাউন থেকে **GitHub Actions** নির্বাচন করুন।
৪. কয়েক সেকেন্ডের মধ্যেই **Actions** ট্যাবে বিল্ড প্রক্রিয়া শুরু হবে এবং সফল হলে আপনার লাইভ ওয়েবসাইট লিংক (`https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`) তৈরি হয়ে যাবে।

> **দ্রষ্টব্য:** GitHub Pages শুধু স্ট্যাটিক ফ্রন্টএন্ড হোস্ট করে, তাই অনুদান জমা বা ব্রাউজার ডাটা `localStorage`-এ সংরক্ষিত হবে।

---

## ২. পূর্ণাঙ্গ ব্যাকএন্ড সার্ভারসহ (Node.js + Express) প্রকাশ করতে চাইলে

আপনি যদি কেন্দ্রীয় সার্ভার (`server.ts` ও `/api/*`) এবং অ্যাডমিন ভেরিফিকেশন সব ডিভাইসে লাইভ সিঙ্ক করতে চান, তবে একই GitHub রিপোজিটরি থেকে নিচের যেকোনো সার্ভারে ডিপ্লয় করতে পারবেন:

- **Render.com / Railway.app / Fly.io**
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Port:** `3000` (অথবা সার্ভারের ডিফল্ট `PORT` এনভায়রনমেন্ট ভ্যারিয়েবল)

---

## লোকাল কম্পিউটারে চালানোর নিয়ম

```bash
npm install
npm run dev
```

ব্রাউজারে খুলুন: `http://localhost:3000`
