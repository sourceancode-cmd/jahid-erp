// @ts-nocheck
"use client";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { auth, db } from "../lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import Link from "next/link";
import { Menu, X, LayoutDashboard, Box, Package, Upload, Store, FileText, Users, ShoppingCart, Database, LogOut, Wallet } from "lucide-react";
import "./globals.css"; // ✅ CSS ইমপোর্ট

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [userRole, setUserRole] = useState("");
  const [userName, setUserName] = useState("");
  const [activeShop, setActiveShop] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  const isHome = pathname === "/admin";
  const isPublic = pathname === "/";

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(async (user) => {
      if (user && user.email) {
        if (user.email === "admin@jahid.com") {
          setUserRole("admin");
          setUserName("Admin");
        } else {
          const docSnap = await getDoc(doc(db, "users", user.email));
          if (docSnap.exists()) {
            setUserRole(docSnap.data().role);
            setUserName(docSnap.data().name);
          }
        }
      } else {
        if (pathname !== "/login" && pathname !== "/") router.push("/login");
      }
    });
    return () => unsub();
  }, [pathname, router]);

  // শেষ যে দোকানের ড্যাশবোর্ড খোলা হয়েছিল, সেটা সাইডবারের লিংকে বসানো হয়
  useEffect(() => {
    try { setActiveShop(localStorage.getItem("activeShop") || ""); } catch (e) {}
  }, [pathname]);

  const navLinks = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Sales", href: "/sales", icon: ShoppingCart, needsShop: true },
    { name: "Buyers", href: "/buyer-statement", icon: Users },
    { name: "Samples", href: "/samples", icon: Box },
    { name: "Shop Inventory", href: "/shop-inventory", icon: Package, needsShop: true },
    { name: "Shop Accounts", href: "/shop-statement", icon: FileText, needsShop: true },
    { name: "Daily Report", href: "/daily-report", icon: Wallet, adminOnly: true },
    { name: "Warehouse", href: "/warehouse", icon: Store },
    { name: "Products", href: "/products", icon: Database },
    { name: "Categories", href: "/categories", icon: FileText },
    { name: "Bulk Upload", href: "/bulk-upload", icon: Upload },
    { name: "Staff", href: "/staff", icon: Users },
  ];

  if (pathname === "/login") {
    return (
      <html lang="bn">
        <head>
          <title>Jahid Accessories | গার্মেন্টস এক্সেসরিজ — মিরপুর ও সদরঘাট, ঢাকা</title>
          <meta name="description" content="Jahid Accessories — বাংলাদেশে গার্মেন্টস এক্সেসরিজের বিশ্বস্ত সরবরাহকারী। বোতাম, জিপার, সুতা, লেবেলসহ সব ধরনের এক্সেসরিজ। দোকান: মিরপুর ও সদরঘাট, ঢাকা। ফোন: 01701665861" />
          <meta name="keywords" content="Jahid Accessories, garments accessories Bangladesh, গার্মেন্টস এক্সেসরিজ, button zipper thread label Dhaka, Mirpur Sadarghat" />
          <link rel="canonical" href="https://jahidaccessories.com/" />
          <link rel="icon" href="/icon.svg" type="image/svg+xml" />
          <link rel="apple-touch-icon" href="/icon.svg" />
          <link rel="manifest" href="/manifest.json" />
          <meta name="theme-color" content="#1F2D5C" />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Jahid Accessories" />
          <meta property="og:title" content="Jahid Accessories | গার্মেন্টস এক্সেসরিজ — ঢাকা" />
          <meta property="og:description" content="বোতাম, জিপার, সুতা, লেবেলসহ সব ধরনের গার্মেন্টস এক্সেসরিজ। মিরপুর ও সদরঘাট, ঢাকা। ফোন: 01701665861" />
          <meta property="og:url" content="https://jahidaccessories.com/" />
          <meta property="og:image" content="https://jahidaccessories.com/logo.svg" />
          <meta name="twitter:card" content="summary_large_image" />
        </head>
        <body>
          {children}
        </body>
      </html>
    );
  }

  if (isPublic) {
    return (
      <html lang="bn">
        <head>
          <title>Jahid Accessories | গার্মেন্টস এক্সেসরিজ — মিরপুর ও সদরঘাট, ঢাকা</title>
          <meta name="description" content="Jahid Accessories — বাংলাদেশে গার্মেন্টস এক্সেসরিজের বিশ্বস্ত সরবরাহকারী। বোতাম, জিপার, সুতা, লেবেলসহ সব ধরনের এক্সেসরিজ। দোকান: মিরপুর ও সদরঘাট, ঢাকা। ফোন: 01701665861" />
          <meta name="keywords" content="Jahid Accessories, garments accessories Bangladesh, গার্মেন্টস এক্সেসরিজ, button zipper thread label Dhaka, Mirpur Sadarghat" />
          <link rel="canonical" href="https://jahidaccessories.com/" />
          <link rel="icon" href="/icon.svg" type="image/svg+xml" />
          <link rel="apple-touch-icon" href="/icon.svg" />
          <link rel="manifest" href="/manifest.json" />
          <meta name="theme-color" content="#1F2D5C" />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Jahid Accessories" />
          <meta property="og:title" content="Jahid Accessories | গার্মেন্টস এক্সেসরিজ — ঢাকা" />
          <meta property="og:description" content="বোতাম, জিপার, সুতা, লেবেলসহ সব ধরনের গার্মেন্টস এক্সেসরিজ। মিরপুর ও সদরঘাট, ঢাকা। ফোন: 01701665861" />
          <meta property="og:url" content="https://jahidaccessories.com/" />
          <meta property="og:image" content="https://jahidaccessories.com/logo.svg" />
          <meta name="twitter:card" content="summary_large_image" />
        </head>
        <body>
          {children}
        </body>
      </html>
    );
  }

  return (
    <html lang="bn">
        <head>
          <title>Jahid Accessories | গার্মেন্টস এক্সেসরিজ — মিরপুর ও সদরঘাট, ঢাকা</title>
          <meta name="description" content="Jahid Accessories — বাংলাদেশে গার্মেন্টস এক্সেসরিজের বিশ্বস্ত সরবরাহকারী। বোতাম, জিপার, সুতা, লেবেলসহ সব ধরনের এক্সেসরিজ। দোকান: মিরপুর ও সদরঘাট, ঢাকা। ফোন: 01701665861" />
          <meta name="keywords" content="Jahid Accessories, garments accessories Bangladesh, গার্মেন্টস এক্সেসরিজ, button zipper thread label Dhaka, Mirpur Sadarghat" />
          <link rel="canonical" href="https://jahidaccessories.com/" />
          <link rel="icon" href="/icon.svg" type="image/svg+xml" />
          <link rel="apple-touch-icon" href="/icon.svg" />
          <link rel="manifest" href="/manifest.json" />
          <meta name="theme-color" content="#1F2D5C" />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="Jahid Accessories" />
          <meta property="og:title" content="Jahid Accessories | গার্মেন্টস এক্সেসরিজ — ঢাকা" />
          <meta property="og:description" content="বোতাম, জিপার, সুতা, লেবেলসহ সব ধরনের গার্মেন্টস এক্সেসরিজ। মিরপুর ও সদরঘাট, ঢাকা। ফোন: 01701665861" />
          <meta property="og:url" content="https://jahidaccessories.com/" />
          <meta property="og:image" content="https://jahidaccessories.com/logo.svg" />
          <meta name="twitter:card" content="summary_large_image" />
        </head>
        <body>
        <div className="flex h-screen bg-gray-50">
          {!isHome && (
            <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-brand-navy text-white transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:relative md:translate-x-0 transition-transform duration-300`}>
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <img src="/logo-dark.svg" alt="Jahid Accessories" className="h-10 w-auto" />
                <button onClick={() => setIsSidebarOpen(false)} className="md:hidden"><X size={24} /></button>
              </div>
              
              <div className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-140px)]">
                {navLinks.filter((link) => !link.adminOnly || userRole === "admin").map((link) => {
                  const Icon = link.icon;
                  const href = link.needsShop && activeShop ? `${link.href}?shop=${encodeURIComponent(activeShop)}` : link.href;
                  return (
                    <Link key={link.name} href={href} onClick={() => setIsSidebarOpen(false)} className={`flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition ${pathname === link.href ? "bg-white/20 font-bold" : ""}`}>
                      <Icon size={20} /> {link.name}
                    </Link>
                  );
                })}
              </div>

              <div className="absolute bottom-0 w-full p-4 border-t border-white/10">
                <button onClick={() => auth.signOut().then(() => router.push("/login"))} className="flex items-center gap-2 text-red-300 hover:text-white w-full p-2"><LogOut size={20} /> Logout</button>
              </div>
            </div>
          )}

          <div className="flex-1 flex flex-col overflow-hidden">
            <header className={`bg-white shadow-sm p-4 flex items-center justify-between ${isHome ? "hidden md:flex" : "flex"}`}>
              <button onClick={() => setIsSidebarOpen(true)} className={`${isHome ? "md:hidden" : ""}`}><Menu size={24} /></button>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-gray-700">{userName} ({userRole})</span>
              </div>
            </header>
            <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
