# Proje Planı: Borç Takip ve Gelir/Gider Uygulaması

## 📋 Genel Bakış
Türkiye pazarını hedefleyen, kullanıcıların borçlarını yönetmelerine ve gelir/gider takibi yapmalarına yardımcı olan bir mobil uygulama. Tasarımda modern ve premium bir estetik (Figma referansı baz alınarak) hedeflenmektedir.

**Proje Tipi:** MOBİL (iOS & Android) - React Native / Expo

---

## 🎯 Başarı Kriterleri
- Kullanıcıların borçlarını kalem kalem ekleyebilmesi.
- Aylık gelir/gider dengesinin görselleştirilmesi (Grafikler).
- Local storage ile verilerin güvenli ve hızlı saklanması.
- Ads (Reklam) ve Freemium (Abonelik) modellerinin aktif çalışması.
- Figma referansına sadık, premium UI/UX.

---

## 🛠️ Teknoloji Yığını
- **Framework:** React Native (Expo) - Hızlı geliştirme ve kolay dağıtım için.
- **State/Storage:** React Native Async Storage (Local Storage).
- **Styling:** StyleSheet veya Styled-components (Vanilla CSS yaklaşımı).
- **Grafikler:** react-native-chart-kit / victory-native.
- **Gelir:** Google AdMob (Reklam) & Expo In-App Purchases (Abonelik).

---

## 📂 Dosya Yapısı (Planlanan)
```text
/
├── assets/             # Görseller ve fontlar
├── src/
│   ├── components/     # UI Bileşenleri (Kartlar, Butonlar)
│   ├── screens/        # Ana Ekranlar (Dashboard, AddExpense, Analytics)
│   ├── store/          # Local storage yönetimi
│   ├── services/       # Reklam ve Ödeme servisleri
│   └── utils/          # Yardımcı fonksiyonlar (Para birimi formatlama vb.)
├── App.js              # Ana giriş noktası
└── app.json            # Expo konfigürasyonu
```

---

## 📝 Görev Dağılımı ve İş Takvimi

### Faz 1: Temel Altyapı ve UI (Foundation)
| Görev ID | Görev Adı | Ajan | Öncelik | Bağımlılık | Giriş -> Çıktı -> Doğrulama |
| :--- | :--- | :--- | :--- | :--- | :--- |
| T1 | Expo Projesinin Başlatılması | `mobile-developer` | P0 | Yok | `npx create-expo-app` -> Proje İskeleti -> `npm start` ile çalışması. [x] |
| T2 | Tasarım Sistemi ve Renk Paleti | `mobile-developer` | P0 | T1 | Figma Referansı -> `constants/Colors.js` -> UI tutarlılığı. [x] |
| T3 | Dashboard (Ana Ekran) UI | `mobile-developer` | P1 | T2 | Tasarım -> Dashboard Screen -> Figma ile görsel eşleşme. [x] |

### Faz 2: Veri Yönetimi ve Fonksiyonellik
| Görev ID | Görev Adı | Ajan | Öncelik | Bağımlılık | Giriş -> Çıktı -> Doğrulama |
| :--- | :--- | :--- | :--- | :--- | :--- |
| T4 | Local Storage Servisi | `mobile-developer` | P0 | T1 | Async Storage -> CRUD metodları -> Verinin uygulama kapansa da kalması. [x] |
| T5 | Borç/Gider Ekleme Formu | `mobile-developer` | P1 | T4 | UI Form -> Kayıt İşlemi -> Veritabanına (Local) eklenmesi. [x] |
| T6 | Gelir/Gider Analiz Grafikleri | `mobile-developer` | P2 | T5 | Veri -> Chart UI -> Grafiklerin doğru matematik ile çizilmesi. [x] |

### Faz 3: Gelir Modelleri (Monetization)
| Görev ID | Görev Adı | Ajan | Öncelik | Bağımlılık | Giriş -> Çıktı -> Doğrulama |
| :--- | :--- | :--- | :--- | :--- | :--- |
| T7 | AdMob Entegrasyonu | `mobile-developer` | P1 | T1 | SDK -> Banner/Interstitial Ads -> Reklamların görünmesi. |
| T8 | Freemium & Abonelik Mantığı | `mobile-developer` | P1 | T7 | Auth State -> Ads Toggle -> Abone olanlarda reklamın kalkması. |

---

## 🏁 Phase X: Final Kontrol Listesi
- [ ] Mor/Mavi premium tasarım dili uygulandı mı?
- [ ] Uygulama iOS ve Android simülatörlerinde test edildi mi?
- [ ] Local storage verileri doğru kaydediyor ve çekiyor mu?
- [ ] Reklamlar ve abonelik kontrolü çalışıyor mu?
- [ ] `security_scan.py` ve `mobile_audit.py` çalıştırıldı mı?
