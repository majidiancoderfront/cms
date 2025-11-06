# سیستم مدیریت محتوا (CMS) با GraphQL و React

یک سیستم مدیریت محتوا کامل با استفاده از React، GraphQL و shadcn/ui.

## ویژگی‌ها

- ✅ سیستم احراز هویت (ورود و ثبت‌نام)
- ✅ پنل کاربر و ادمین جداگانه
- ✅ قابلیت ایجاد، ویرایش و حذف مطالب
- ✅ کاربران فقط می‌توانند مطالب خود را مدیریت کنند
- ✅ ادمین می‌تواند تمام مطالب و کاربران را مدیریت کند
- ✅ جستجو و فیلتر مطالب
- ✅ UI مدرن با shadcn/ui و Tailwind CSS
- ✅ استفاده از Apollo Client برای GraphQL

## نصب و راه‌اندازی

### 1. نصب وابستگی‌ها

```bash
npm install
```

### 2. راه‌اندازی سرور GraphQL

در یک ترمینال جداگانه:

```bash
npm run server
```

سرور GraphQL روی پورت 4000 اجرا می‌شود: http://localhost:4000/graphql

### 3. راه‌اندازی برنامه React

در ترمینال دیگر:

```bash
npm run dev
```

برنامه React روی پورت 3000 اجرا می‌شود: http://localhost:3000

## حساب‌های تست

### ادمین:
- **ایمیل**: admin@example.com
- **رمز عبور**: admin123

### کاربر عادی:
- **ایمیل**: user1@example.com
- **رمز عبور**: user123

## ساختار پروژه

```
cms/
├── server.js                    # سرور GraphQL با authentication
├── src/
│   ├── main.jsx                # نقطه ورود برنامه
│   ├── App.jsx                 # کامپوننت اصلی با روتینگ و Protected Routes
│   ├── index.css               # استایل‌های Tailwind
│   ├── contexts/
│   │   └── AuthContext.jsx     # Context برای مدیریت احراز هویت
│   ├── components/
│   │   ├── Navbar.jsx          # نوار بالایی
│   │   └── ui/                 # کامپوننت‌های shadcn/ui
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── input.jsx
│   │       ├── label.jsx
│   │       ├── badge.jsx
│   │       ├── alert.jsx
│   │       └── textarea.jsx
│   ├── lib/
│   │   └── utils.js            # توابع کمکی
│   └── pages/
│       ├── Login.jsx           # صفحه ورود
│       ├── Register.jsx        # صفحه ثبت‌نام
│       ├── Dashboard.jsx       # پنل کاربر
│       ├── AdminPanel.jsx      # پنل ادمین
│       ├── AdminUsers.jsx      # مدیریت کاربران
│       ├── ArticleForm.jsx     # فرم ایجاد/ویرایش
│       └── ArticleDetail.jsx   # جزئیات مطلب
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## استفاده از برنامه

### برای کاربران عادی:

1. **ثبت‌نام**: از صفحه ثبت‌نام یک حساب کاربری جدید ایجاد کنید
2. **ورود**: با ایمیل و رمز عبور وارد شوید
3. **پنل کاربر**: پس از ورود، به پنل کاربر منتقل می‌شوید
4. **ایجاد مطلب**: می‌توانید مطالب جدید ایجاد کنید
5. **مدیریت مطالب**: فقط مطالب خودتان را می‌توانید مشاهده، ویرایش و حذف کنید

### برای ادمین:

1. **ورود**: با حساب ادمین وارد شوید
2. **پنل ادمین**: مشاهده تمام مطالب و آمار
3. **مدیریت کاربران**: حذف کاربران از سیستم
4. **مدیریت مطالب**: مشاهده و مدیریت تمام مطالب

## قابلیت‌های امنیتی

- کاربران فقط می‌توانند مطالب خود را ویرایش/حذف کنند
- ادمین می‌تواند تمام مطالب را مدیریت کند
- احراز هویت با JWT Token
- Protected Routes برای صفحات نیازمند احراز هویت
- Role-based access control (Admin/User)

## فیلدهای فرم

- **عنوان**: عنوان مطلب (الزامی)
- **محتوا**: محتوای کامل مطلب (الزامی)
- **دسته‌بندی**: دسته‌بندی مطلب (الزامی)
- **برچسب‌ها**: برچسب‌ها را با کاما جدا کنید (اختیاری)
- **وضعیت**: منتشر شده یا پیش‌نویس

## تکنولوژی‌های استفاده شده

### Frontend:
- React 18
- Apollo Client (GraphQL)
- React Router
- shadcn/ui
- Tailwind CSS
- React Hook Form
- Zod (Validation)
- Lucide React (Icons)

### Backend:
- Node.js
- Express
- Apollo Server
- GraphQL
- JWT (JSON Web Tokens)
- bcryptjs (Password Hashing)

## نکات

- سرور GraphQL باید قبل از اجرای برنامه React راه‌اندازی شود
- داده‌ها در حافظه سرور ذخیره می‌شوند و پس از راه‌اندازی مجدد سرور از بین می‌روند
- برای استفاده در محیط تولید، باید یک پایگاه داده واقعی متصل شود
- JWT Secret در production باید تغییر کند

## توسعه

برای افزودن کامپوننت‌های جدید shadcn/ui، می‌توانید از [shadcn/ui documentation](https://ui.shadcn.com) استفاده کنید.

