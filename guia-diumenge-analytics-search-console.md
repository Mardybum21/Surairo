# Guia de diumenge: connectar Analytics i Search Console de SURARIO

**Per a:** Joan, des del PC, diumenge 21 de desembre de 2026
**Compte del projecte:** surairopatagonia@gmail.com
**Web:** https://surairo.vercel.app
**Sitemap:** https://surairo.vercel.app/sitemap.xml

> Important: fes-ho tot amb el compte del projecte, no amb el personal. Si el navegador té diverses sessions de Google, obre una finestra d'incògnit o comprova l'avatar de dalt a la dreta a cada pas.

## 1. Google Analytics

1. Entra a https://analytics.google.com amb surairopatagonia@gmail.com.
2. Comprova primer si ja existeix una propietat de SURARIO / surairo.vercel.app. La web ja porta GA4 integrat amb consentiment, així que pot ser que la propietat ja existeixi i només calgui confirmar que rep dades.
3. Si existeix: obre **Informes → Temps real**, visita https://surairo.vercel.app/es en una altra pestanya, accepta les galetes i comprova que apareix una visita activa.
4. Anota l'**ID de mesura** (format `G-XXXXXXXXXX`): Administració → Fluxos de dades → web. Passa-me'l perquè el contrasti amb el que hi ha al codi; si no coincideix, no canviïs res encara.
5. Si no existeix cap propietat: crea'n una de nova per a SURARIO, zona horària Europe/Madrid, moneda EUR, flux web per a https://surairo.vercel.app. Anota l'ID de mesura nou i passa-me'l abans de tocar codi: jo faré el canvi i el desplegaré amb preview per a la teva revisió.
6. No activis Google Ads, senyals ni cap opció de pagament.

## 2. Google Search Console

1. Entra a https://search.google.com/search-console amb surairopatagonia@gmail.com.
2. Afegeix una propietat de tipus **Prefix d'URL** amb exactament: `https://surairo.vercel.app`
   - No facis servir propietat de domini: requereix DNS i ara no tenim domini propi.
3. Verificació: tria el mètode que ofereixi Google. Si Analytics ja està connectat amb el mateix compte, pot verificar automàticament. Si demana etiqueta HTML o fitxer HTML, copia el valor exacte i passa-me'l: l'afegiré al codi i desplegaré; després prem **Verificar**.
4. Un cop verificat, ves a **Sitemaps** i envia: `sitemap.xml`
5. Comprova que l'estat passa a «Correcte» i anota quantes URL detecta.
6. Ves a **Inspecció d'URL** i demana indexació, com a mínim, de:
   - https://surairo.vercel.app/es
   - https://surairo.vercel.app/en
   - https://surairo.vercel.app/es/antartida
   - https://surairo.vercel.app/es/antartida/cuanto-cuesta-viajar-antartida-2027
7. No demanis indexació de desenes d'URL de cop; amb les principals n'hi ha prou per començar.

## 3. Què m'has de passar després

- ID de mesura d'Analytics (`G-...`) i si la propietat ja existia o l'has creada.
- Si Search Console ha verificat automàticament o quin valor d'etiqueta/fitxer demana.
- Estat del sitemap i nombre d'URL detectades.
- Captura o text de qualsevol error, tal com surt.

Amb això jo contrastaré l'ID amb el codi, faré els canvis que calguin amb preview per a la teva revisió i activaré l'informe setmanal de visites, cerques i pàgines amb les 20 cerques objectiu per idioma de `cerques-objectiu.md`.

## Si alguna cosa falla

- **Contrasenya rebutjada:** no insisteixis amb contrasenyes d'altres comptes; recupera l'accés del compte del projecte amb el correu de recuperació i torna-ho a provar.
- **Propietat d'una altra persona:** no la reclamis sense dir-m'ho; anota què diu exactament.
- **Sitemap amb error:** copia l'error sencer; sovint és només temps d'espera de Google.
