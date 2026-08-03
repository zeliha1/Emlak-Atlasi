# Emlak Atlası


Emlak Atlası, emlak ilanlarının yönetilmesi ve kullanıcılarla paylaşılması amacıyla geliştirilen web tabanlı bir emlak yönetim sistemidir.

Sistem; ilan yönetimi, haber paylaşımı, kullanıcı yönetimi ve iletişim süreçlerini tek bir platform üzerinden yönetmeye olanak sağlamaktadır. Yönetici paneli sayesinde içerikler kolayca düzenlenebilir ve kullanıcı deneyimi geliştirilebilir.


## Özellikler

### Kullanıcı İşlemleri

- Emlak ilanlarını görüntüleme
- İlan detaylarını inceleme
- Haberleri görüntüleme
- İletişim formu ile mesaj gönderme

### Yönetici İşlemleri

- İlan ekleme, düzenleme ve silme
- Haber yönetimi
- Kullanıcı yönetimi
- Dashboard üzerinden sistem yönetimi
- Görsel yükleme desteği


## Kullanılan Teknolojiler

### Backend

- Node.js
- Express.js
- Express Session
- Socket.IO

### Frontend

- EJS
- HTML
- CSS
- JavaScript

### Veritabanı

- MySQL

### Diğer

- Multer
- Cookie Parser
- Dotenv
- Slugify


## Proje Yapısı

```
Emlak-Atlasi/
│
├── config/
├── controllers/
├── middlewares/
├── models/
├── public/
├── routes/
├── uploads/
├── views/
├── app.js
└── package.json
```


## Kurulum

Projeyi bilgisayarınıza klonlayın.

```bash
git clone https://github.com/zeliha-yildirim/Emlak-Atlasi.git
```

Proje dizinine geçin.

```bash
cd Emlak-Atlasi
```

Gerekli paketleri yükleyin.

```bash
npm install
```

`.env` dosyasını oluşturup gerekli veritabanı bilgilerini ekleyin.

Projeyi geliştirme ortamında çalıştırın.

```bash
npm run dev
```

veya

```bash
npm start
```


## Kullanım

Uygulama çalıştırıldıktan sonra kullanıcılar emlak ilanlarını görüntüleyebilir, haber içeriklerini inceleyebilir ve iletişim formu üzerinden mesaj gönderebilir.

Yönetici paneli üzerinden;

- İlan yönetimi
- Haber yönetimi
- Kullanıcı yönetimi
- Görsel yükleme işlemleri

gerçekleştirilebilmektedir.


## Lisans

Bu proje eğitim ve araştırma amacıyla geliştirilmiştir.
