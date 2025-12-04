# 🚀 Deploy Henteklar til Vercel

## Metode 1: Deploy via Vercel CLI (Anbefalt - Raskest)

### Steg 1: Installer Vercel CLI
```bash
npm install -g vercel
```

### Steg 2: Naviger til prosjektet
```bash
cd henteklar-vercel/henteklar-app
```

### Steg 3: Deploy!
```bash
vercel
```

Følg instruksjonene:
- Logg inn med GitHub, GitLab eller e-post
- Bekreft prosjektinnstillinger (trykk Enter for standard)
- Vent på at byggingen fullføres

### Steg 4: Åpne nettsiden
Du får en URL som: `https://henteklar-app-xxxxx.vercel.app`

---

## Metode 2: Deploy via Vercel Dashboard (Enklest)

### Steg 1: Opprett Vercel-konto
Gå til https://vercel.com og opprett en gratis konto

### Steg 2: Last opp prosjektet

**Alternativ A: Via Git (Anbefalt)**
1. Push prosjektet til GitHub
2. Gå til https://vercel.com/new
3. Klikk "Import Git Repository"
4. Velg ditt repository
5. Vercel vil automatisk detektere Expo-prosjektet
6. Klikk **"Deploy"**

**Alternativ B: Via drag & drop**
1. Zip prosjekt-mappen:
   ```bash
   zip -r henteklar-app.zip henteklar-app -x "*/node_modules/*"
   ```
2. Gå til https://vercel.com/new
3. Dra zip-filen til Vercel dashboardet
4. Klikk **"Deploy"**

### Steg 3: Konfigurer (hvis nødvendig)
Vercel bruker automatisk innstillingene fra `vercel.json`:
- Build Command: `npx expo export --platform web`
- Output Directory: `dist`

### Steg 4: Åpne nettsiden
Klikk på linken Vercel gir deg!

---

## 🎯 Rask deploy-kommando

Hvis du allerede har Vercel CLI installert:

```bash
cd henteklar-vercel/henteklar-app
vercel --prod
```

Ferdig! 🎉

---

## ⚙️ Vercel-innstillinger (allerede konfigurert)

Prosjektet har allerede `vercel.json` med optimale innstillinger:

```json
{
  "buildCommand": "npx expo export --platform web",
  "outputDirectory": "dist",
  "framework": null,
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

Dette sørger for:
- ✅ Expo Web bygges korrekt
- ✅ SPA routing fungerer
- ✅ Alle routes redirecter til index.html

---

## 🔍 Etter deployment

### 1. Test nettsiden
Åpne URL-en Vercel ga deg, for eksempel:
`https://henteklar-app.vercel.app`

### 2. Logg inn
- **E-post**: `staff@barnehagen.no`
- **Passord**: `password123`

### 3. Test alle funksjoner
- ✅ Dashboard
- ✅ Legg til barn
- ✅ Sjekk inn/ut
- ✅ **Historikk** (ny!)
- ✅ Barneprofiler

---

## 📱 Eget domene (valgfritt)

Vil du bruke ditt eget domene? (f.eks. `henteklar.no`)

### I Vercel Dashboard:
1. Gå til prosjektet ditt
2. Klikk **"Settings"** → **"Domains"**
3. Legg til domenet ditt
4. Følg instruksjonene for DNS-oppsett

---

## 🔄 Oppdater nettsiden senere

Når du gjør endringer:

```bash
# Med Vercel CLI
vercel --prod

# Eller push til Git (hvis du bruker Git)
git add .
git commit -m "Oppdateringer"
git push
# Vercel deployer automatisk!
```

---

## 🐛 Feilsøking

### Problem: "Build failed"
**Løsning**: Sjekk at alle avhengigheter er i `package.json`
```bash
npm install
vercel --prod
```

### Problem: "404 on refresh"
**Løsning**: `vercel.json` rewrites er allerede konfigurert ✅

### Problem: "Blank page"
**Løsning**: Sjekk nettleser-konsollen (F12) for feil

### Problem: "AsyncStorage not working"
**Løsning**: På web brukes automatisk localStorage i stedet. Dette er allerede håndtert i koden ✅

---

## 💰 Kostnad

Vercel er **GRATIS** for:
- ✅ Ubegrenset deployments
- ✅ Automatiske SSL-sertifikater
- ✅ Global CDN
- ✅ Hobby-prosjekter

Perfect for Henteklar! 🎉

---

## 📞 Support

### Trenger du hjelp?
- Vercel dokumentasjon: https://vercel.com/docs
- Expo Web dokumentasjon: https://docs.expo.dev/guides/web/

### Alt fungerer ikke?
Sjekk at:
- Node.js er installert
- Du er i riktig mappe (`henteklar-app`)
- `vercel.json` eksisterer
- `package.json` er komplett

---

## ✅ Sjekkliste

- [ ] Opprett Vercel-konto
- [ ] Installer Vercel CLI (valgfritt)
- [ ] Naviger til `henteklar-app` mappen
- [ ] Kjør `vercel` eller last opp via dashboard
- [ ] Åpne URL-en Vercel gir deg
- [ ] Logg inn og test alle funksjoner
- [ ] Del linken med teamet! 🎊

---

**Estimert tid**: 5-10 minutter fra start til ferdig nettside! ⚡

**URL du får**: `https://henteklar-app-[random].vercel.app`

Du kan senere konfigurere et penere navn i Vercel-innstillingene.

---

🎉 **Gratulerer! Henteklar er nå live på internett!**
