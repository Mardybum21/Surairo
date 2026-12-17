# SURARIO — Pla de marketplace per fases

**Data:** 17 de desembre de 2026
**Estat:** MVP construït en preview a la branca `feat/marketplace-mvp` (directori amb filtres, 18 fitxes demo marcades, formulari de sol·licitud amb consentiment GDPR preparat per al correu del projecte, pàgina «Publica tu servicio» es/en). Cap proveïdor contactat, cap pagament activat, producció sense tocar.
**Visió de Joan (17/12/2026):** Surairo com a marketplace: en un sol lloc, informació útil i reserva de guies/excursions, hotels, cabanes, restaurants, tours i creuaments de balsa, més compra de material. Proveïdors reals publicant a Surairo, usuari que busca/compara/reserva dins de Surairo i comissió per reserva per a Joan.

## La decisió de fons

Hi ha dues capes que conviuen, no s'exclouen:

1. **Afiliat (ja preparat):** Surairo informa i deriva; la reserva es tanca al proveïdor (Civitatis, GetYourGuide, Stay22/Booking, Amazon, operadors antàrtics). Ingrés immediat quan hi ha IDs, zero risc operatiu, però comissió petita i relació amb el client del proveïdor.
2. **Marketplace (la visió):** proveïdors locals publiquen a Surairo; la sol·licitud/reserva neix dins de Surairo; Joan cobra comissió pactada. Més control i marge, però cal oferta real, confiança, atenció a l'usuari i, si es cobra en nom de tercers, estructura fiscal/legal.

L'ordre correcte és afiliat primer (sòl d'ingressos i mesura de demanda) i marketplace damunt, destinació a destinació, allà on l'afiliat no cobreix bé: guies locals, cabanes petites, restaurants, balses locals i tours que no són a les grans plataformes.

## Fase 0 — Ara (sense cost, ja en marxa)

- Diumenge: Joan connecta Analytics i Search Console des del PC (guia preparada).
- Registres d'afiliat gratuïts i IDs per activar els 10 espais ja preparats.
- Mesurar quines destinacions i categories generen clics de reserva: això diu on el marketplace té demanda abans de captar cap proveïdor.

## Fase 1 — MVP marketplace (preview, sense pagaments)

Objectiu: validar que proveïdors i usuaris volen això, sense tocar diners de tercers.

- **Directori de proveïdors** per destinació i categoria (guies, allotjament, restaurants, tours, balses/transport), integrat a les 15 guies de destinació ja construïdes en preview.
- **Fitxa de proveïdor:** serveis, zona, idiomes, preus orientatius datats, condicions, fotos amb permís, ressenyes quan n'hi hagi.
- **Sol·licitud de reserva/pressupost dins de Surairo:** formulari amb dates, persones, servei i contacte, amb consentiment GDPR explícit per passar les dades al proveïdor. Joan (o el sistema) la reenvia al proveïdor; el pagament es fa directament amb el proveïdor.
- **Pàgina "Publica el teu negoci":** proposta de valor, comissió orientativa, formulari d'alta de proveïdor amb verificació manual abans de publicar.
- **Comissió fase 1:** pacte escrit simple per proveïdor (percentatge sobre reserva tancada originada a Surairo, o quota fixa per lead qualificat). Sense cobrament dins de la web, el risc fiscal és el d'una comissió/intermediació, a confirmar amb gestor abans del primer cobrament.
- **CRM mínim:** registre de sol·licituds, proveïdors i estat (nova, enviada, tancada, comissió) — encaixa amb el CRM que Joan ja tenia en ment per a Surairo. Cap canvi de regles/dades de Firestore sense autorització de Joan.

Criteri per passar de fase: sol·licituds reals rebudes i almenys uns quants proveïdors actius que responen i tanquen reserves.

## Fase 2 — Oferta real i confiança

- Captació de proveïdors per destinació prioritària (començar per 2–3: Ushuaia com a porta antàrtica, El Chaltén/El Calafate, Torres del Paine/Puerto Natales), amb materials de captació en espanyol preparats per a revisió de Joan abans d'enviar res.
- Ressenyes verificades de reserves originades a Surairo, disponibilitat/calendari bàsic, resposta en temps pactat com a requisit de permanència.
- Acords de lead amb agències especialistes (Antàrtida) en paral·lel: és la via de més valor per lead segons l'anàlisi de monetització.
- Contingut editorial que alimenta el marketplace: cada guia de destinació enllaça a proveïdors reals de la seva zona, no només a afiliats genèrics.

## Fase 3 — Marketplace complet (només amb volum i estructura)

- Pagament dins de Surairo amb repartiment automàtic de comissió (p. ex. Stripe Connect), cancel·lacions i reemborsaments regulats, missatgeria usuari–proveïdor, panell del proveïdor.
- Requereix abans: alta fiscal adequada, assessorament legal (condicions de contractació, responsabilitat com a intermediari, protecció al consumidor, normativa de viatges combinats si s'empaqueten serveis), assegurança i atenció al client. No s'activa sense decisió explícita de Joan.

## Riscos i com es controlen

- **Ou i gallina:** sense proveïdors no hi ha usuaris i a l'inrevés. Control: afiliat cobreix l'oferta mentre es capta proveïdor local; començar per poques destinacions.
- **Qualitat i confiança:** un mal proveïdor crema la marca. Control: verificació manual, ressenyes només de sol·licituds reals, retirada ràpida.
- **Legal/fiscal:** cobrar en nom de tercers canvia les obligacions. Control: fase 1 sense pagaments dins; gestor i assessorament abans de fase 3 i del primer cobrament rellevant.
- **Temps de Joan:** cada sol·licitud manual costa minuts. Control: formulari que qualifica (dates, pressupost, persones), plantilles de reenviament i, més endavant, automatització.

## Què necessita Joan per arrencar la fase 1

1. Aprovar aquest pla o demanar canvis (i decidir si l'estructura "tot en un" en preview puja a producció, perquè el marketplace s'hi recolza).
2. Destinacions inicials del marketplace (proposta: Ushuaia, El Chaltén/El Calafate, Torres del Paine).
3. Comissió orientativa a oferir als primers proveïdors (proposta a discutir: percentatge sobre reserva tancada, més baix al principi a canvi de ser dels primers).
4. Diumenge: Analytics i Search Console, per mesurar demanda abans de captar.

Amb l'aprovació, l'assistent construeix l'MVP en preview: directori, fitxes, formularis de sol·licitud i d'alta de proveïdor, i CRM mínim, tot sense cost i sense contactar cap proveïdor fins que Joan aprovi els materials de captació.


## Captació de primers proveïdors (fase 2, amb aprovació de Joan)

Ordre recomanat, destinació a destinació: Ushuaia (porta Antàrtida, més valor per lead), El Chaltén/El Calafate i Torres del Paine/Puerto Natales. A qui: guies locals independents, cabanes i hotels petits sense canal propi fort, restaurants amb reserva, empreses locals de tours i navegació, i operadors de balses quan hi hagi contacte comercial clar. Com: llista manual per destinació (web, Instagram, Google Maps), missatge curt en espanyol, sense spam massiu i amb aprovació de Joan de la llista i el text abans d'enviar res. Objectiu inicial: 5–10 proveïdors verificats per destinació prioritària, amb acord escrit simple de comissió.

Missatge tipus (espanyol, per revisar abans d'enviar):

> Hola, soy Joan, de SURARIO (surairo.vercel.app), una guía bilingüe de Patagonia + Antártida donde los viajeros planifican todo su viaje. Estamos abriendo un marketplace de proveedores locales y queremos publicar servicios de [destino] sin cuota de alta: solo pagas una comisión pactada por reserva cerrada que llegue desde SURARIO. Tu ficha iría en español e inglés, enlazada desde nuestra guía de [destino], y recibirías solicitudes con fechas y contacto para confirmar directamente. ¿Te interesa que te prepare la ficha sin compromiso?

## Comissions orientatives MVP

Guies i tours 10–15 %; allotjament 8–12 %; restaurants quota per reserva o 5–10 %; balses/transport 5–10 %; Antàrtida acord per operador o per lead qualificat. Rang publicat a la pàgina de proveïdors; comissió exacta pactada per escrit abans de publicar cada fitxa. Sense pagament dins de la web a la fase MVP: el viatger paga directament al proveïdor i SURARIO factura la comissió.

## Implicacions legals/fiscals a alt nivell (no és assessorament definitiu)

- **Espanya:** cobrar comissions és activitat econòmica des del primer euro: alta censal (model 036), valorar alta d'autònom segons habitualitat i ingressos, IVA segons qui sigui el destinatari del servei d'intermediació (proveïdor a l'Argentina/Xile: probable exportació de serveis, a confirmar), IRPF i facturació. Gestor abans del primer cobrament rellevant.
- **Argentina/Xile:** el proveïdor factura al viatger segons la seva normativa local; la comissió a un intermediari estranger pot tenir retencions o requisits de canvi, a pactar i verificar amb assessor local quan hi hagi volum.
- **Consumidor i dades:** condicions clares de qui és responsable del servei (el proveïdor), política de cancel·lació per escrit, consentiment GDPR per passar dades de la sol·licitud al proveïdor i ressenyes només verificades.
- **Fase de pagaments:** cobrar en nom de tercers (Stripe Connect o similar) exigeix estructura fiscal, condicions de contractació, gestió de reemborsaments i possible normativa de viatges combinats si s'empaqueten serveis. No s'activa sense decisió explícita de Joan i assessorament professional.

## Model de dades i persistència

Tipus preparats a `src/data/marketplace.ts`: proveïdors, serveis/anuncis, sol·licituds de reserva i ressenyes. MVP amb dades locals/demo i formularis que preparen un correu a `surairopatagonia@gmail.com` des del client de l'usuari: sense credencials al codi i sense enviament a tercers. Fase següent, només amb autorització de Joan: persistència (Firestore/CRM) per a sol·licituds, proveïdors i estat de comissions, sense tocar regles ni dades existents sense permís.
