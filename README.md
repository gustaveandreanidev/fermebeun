# Site Web Ferme Beun

Site web moderne pour la Ferme Beun, située au pied du mont Cassel dans les Hauts-de-France.

## 🎨 Caractéristiques

- Design moderne avec palette de couleurs verte et blanc
- Section Hero avec vidéo en arrière-plan
- Sections : Activités, Notre Ferme, Nos Engagements, Nos Produits, Blog, Contact
- Formulaire de contact intégré avec EmailJS
- Design responsive (mobile, tablette, desktop)
- Animations au scroll
- Navigation fluide

## 📁 Structure du projet

```
FERME_BEUN/
├── index.html          # Page principale
├── styles.css          # Styles CSS
├── script.js           # JavaScript (EmailJS, interactions)
├── assets/
│   └── hero.mp4        # Vidéo pour la section hero
└── README.md           # Ce fichier
```

## 🚀 Installation

1. Clonez ou téléchargez ce projet
2. Assurez-vous que la vidéo `assets/hero.mp4` est présente
3. Configurez EmailJS (voir section ci-dessous)
4. Ouvrez `index.html` dans un navigateur ou servez-le via un serveur web local

## 📧 Configuration EmailJS

Le formulaire de contact utilise EmailJS pour envoyer les emails. Voici comment le configurer :

### Étape 1 : Créer un compte EmailJS

1. Allez sur [https://www.emailjs.com/](https://www.emailjs.com/)
2. Créez un compte gratuit
3. Connectez votre service email (Gmail, Outlook, etc.)

### Étape 2 : Créer un service email

1. Dans le dashboard EmailJS, allez dans "Email Services"
2. Cliquez sur "Add New Service"
3. Choisissez votre fournisseur email (Gmail recommandé)
4. Suivez les instructions pour connecter votre compte
5. Notez le **Service ID** (ex: `service_xxxxx`)

### Étape 3 : Créer un template email

1. Allez dans "Email Templates"
2. Cliquez sur "Create New Template"
3. Utilisez ce template :

```
Sujet: Nouveau message depuis le site Ferme Beun

Contenu:
Bonjour,

Vous avez reçu un nouveau message depuis le site web de la Ferme Beun.

Nom: {{from_name}}
Email: {{from_email}}
Téléphone: {{phone}}

Message:
{{message}}

---
Cet email a été envoyé depuis le formulaire de contact du site fermebeun.com
```

4. Notez le **Template ID** (ex: `template_xxxxx`)

### Étape 4 : Obtenir votre clé publique

1. Allez dans "Account" > "General"
2. Copiez votre **Public Key** (ex: `xxxxxxxxxxxxx`)

### Étape 5 : Configurer le code

Ouvrez `script.js` et remplacez les valeurs suivantes :

```javascript
// Ligne 2
emailjs.init("YOUR_PUBLIC_KEY"); // Remplacez par votre clé publique

// Lignes 60-62
const serviceID = 'YOUR_SERVICE_ID';    // Remplacez par votre Service ID
const templateID = 'YOUR_TEMPLATE_ID';   // Remplacez par votre Template ID
const publicKey = 'YOUR_PUBLIC_KEY';     // Remplacez par votre clé publique
```

### Étape 6 : Tester

1. Ouvrez le site dans votre navigateur
2. Remplissez le formulaire de contact
3. Envoyez un message de test
4. Vérifiez que vous recevez bien l'email

## 🎨 Personnalisation

### Couleurs

Les couleurs peuvent être modifiées dans `styles.css` via les variables CSS :

```css
:root {
    --primary-green: #2d5016;      /* Vert foncé principal */
    --secondary-green: #4CAF50;    /* Vert secondaire */
    --light-green: #81C784;        /* Vert clair */
    --lighter-green: #C8E6C9;      /* Vert très clair */
    --lightest-green: #E8F5E9;     /* Vert le plus clair */
}
```

### Images du blog

Les images du blog utilisent actuellement des placeholders. Remplacez-les par vos vraies images :

1. Créez un dossier `assets/blog/`
2. Ajoutez vos images
3. Modifiez les balises `<img>` dans la section blog de `index.html`

Exemple :
```html
<img src="assets/blog/promo-fraises.jpg" alt="Grande promo fraises">
```

## 📱 Compatibilité

- ✅ Chrome (dernière version)
- ✅ Firefox (dernière version)
- ✅ Safari (dernière version)
- ✅ Edge (dernière version)
- ✅ Mobile (iOS Safari, Chrome Mobile)

## 🔧 Technologies utilisées

- HTML5
- CSS3 (Variables CSS, Grid, Flexbox)
- JavaScript (ES6+)
- EmailJS (pour le formulaire de contact)

## 📝 Notes

- La vidéo `hero.mp4` doit être présente dans le dossier `assets/`
- Si la vidéo ne charge pas, un fond dégradé vert sera affiché automatiquement
- Le formulaire de contact nécessite une configuration EmailJS pour fonctionner
- Le site est optimisé pour le SEO avec une structure HTML sémantique

## 📞 Support

Pour toute question ou problème, contactez le développeur ou consultez la documentation EmailJS : [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)

---

© 2024 Ferme Beun - Au pied du mont Cassel

