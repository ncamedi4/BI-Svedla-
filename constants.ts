
import { Category, SiteInfo } from './types';

export const SITE_INFO: SiteInfo = {
  phone: '0708-95 50 30',
  phone2: '0708-95 50 25',
  address: 'Smedgatan 1, 233 51 Svedala',
  openingHours: 'Alla dagar hela året enligt överenskommelse',
  openingNote: 'Säkras att ringa är mellan kl. 8–10, samma dag som ni vill komma.',
  paymentNote: 'Vi tar kontanter / Swish',
  pickupNote: 'Varor kan i vissa fall hämtas i Limhamn enligt överenskommelse.',
  email: 'info@bisvedala.se'
};

export const CATEGORIES: Category[] = [
  {
    id: 'honungshantering',
    title: 'Honungshantering',
    description: 'Slingor, silar och kärl för skörden.',
    href: '/honungshantering',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fslunga.jpg.jpeg?alt=media&token=6908ff5a-6f11-4533-bb5c-07826a762660',
    intro: 'Vi hjälper dig från vaxkaka till färdig burk.',
    groups: [
      { 
        title: 'Avtäckningsgafflar i flera varianter', 
        blurb: 'Högkvalitativa gafflar för effektiv avtäckning av honungskakor.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Favtack_1.jpg.jpeg?alt=media&token=7c651db8-ad9d-48ee-aeba-08da95a3dee2' 
      },
      { 
        title: 'Avtäckningsverktyg', 
        blurb: 'Avtäckningsrulle, krage, perforator, honungskam och elektriska avtäckningsverktyg.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Favtack_2.jpg.jpeg?alt=media&token=1c2135cd-cc4c-40b3-bc2a-f1902b331111' 
      },
      { 
        title: 'Avtäckningsbricka', 
        blurb: 'Stabil och praktisk bricka för avtäckningsarbetet.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2F%20.jpg.jpeg?alt=media&token=ab0feb9d-8780-4346-bb56-18ac973880b0' 
      },
      { 
        title: 'Honungspress & Vaxsmältare', 
        blurb: 'Honungspress för motsträviga kakor och den sista honungen i avtäckningsvaxet. Som sen lämpligen hamnar i vaxsmältaren (vaxmaja) för att få fram vaxklumpar.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fpress_maja.jpg.jpeg?alt=media&token=eba0b760-8ba4-4fff-a674-2a98a283f1ef' 
      },
      { 
        title: 'Honungsslungor', 
        blurb: 'Vi har alltid ett par standardslungor som en del reservdelar och tillbehör i lager.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fslunga.jpg.jpeg?alt=media&token=6908ff5a-6f11-4533-bb5c-07826a762660' 
      },
      { 
        title: 'Silar i olika utförande', 
        blurb: 'Rostfria silar för att säkerställa en ren och fin honungsprodukt.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fsil.jpg.jpeg?alt=media&token=74bf43cd-1a96-4ebe-80a9-7683c907da34' 
      },
      { 
        title: 'Honungskärl i flera storlekar', 
        blurb: 'Livsmedelsgodkända kärl med och utan kran för lagring och tappning.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fkarl.jpg.jpeg?alt=media&token=c07d65fa-792b-4cea-b235-0c6871263b08' 
      },
      { 
        title: 'Honungsrörare', 
        blurb: 'Rörare för manuell eller maskinell hantering för att få rätt konsistens.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Frorare.jpg.jpeg?alt=media&token=a18db4b6-2975-48f5-8996-762511ac7efd' 
      },
      { 
        title: 'Doppvärmare', 
        blurb: 'Effektiv utrustning för skonsam uppvärmning av kristalliserad honung.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fdoppvarm.jpg.jpeg?alt=media&token=d2c1255a-c8eb-4598-9f8c-3ab905526d38' 
      },
      { 
        title: 'Refraktometer & Mätutrustning', 
        blurb: 'Refraktometer i flera prisklasser, skumslev och datumstämpel.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Frefraktometer_600.jpg.jpeg?alt=media&token=1b8f2338-69ae-4904-ba25-b656082e22ab' 
      }
    ]
  },
  {
    id: 'bikupor',
    title: 'Bikupor',
    description: 'Kompletta kupor och lösa delar i olika format.',
    href: '/bikupor',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FKupor%2Fkupa_trag.png?alt=media&token=2a0c40fb-5136-49e8-a71f-020f16ef3438',
    intro: 'Vi har kupmaterial i både trä och frigolit för de flesta system.',
    groups: [
      {
        title: 'Klassisk trågkupa',
        blurb: 'En äkta och beprövad kupa för den traditionella biodlaren.',
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FKupor%2Fkupa_trag.png?alt=media&token=2a0c40fb-5136-49e8-a71f-020f16ef3438'
      },
      {
        title: 'Halmkupa',
        blurb: 'Klassisk halmkupa för ett genuint och estetiskt inslag i bigården.',
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FKupor%2Fkupa_halm.png?alt=media&token=c47d8792-60f0-4e80-b0e2-f48a882917eb'
      },
      {
        title: 'Många tillbehör och i flera olika rammått',
        blurb: 'Vi lagerför tillbehör och delar för de flesta vanliga rammått och kupmodeller.',
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FKupor%2FS-hus_1.png?alt=media&token=b7c70b2d-2cb8-4095-813d-ad5545b8d355'
      },
      {
        title: 'Skälderhuskupan: uppstaplingskupa',
        blurb: 'Rationellt och smidigt system för modern och effektiv biodling.',
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FKupor%2FS-hus_2.png?alt=media&token=3f22151f-9355-43f6-a470-ea3c3c93b2fa'
      },
      {
        title: 'Flexikupan: ett ekonomiskt lättviktsalternativ',
        blurb: 'Lättviktssytem i frigolit som är skonsamt för ryggen och plånboken.',
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FKupor%2FFlex_1.png?alt=media&token=757e32e4-a7ae-406d-8fec-74957703117d'
      },
      {
        title: 'Kupdetaljer för egna byggen',
        blurb: 'Allt du behöver för att bygga, laga eller modifiera dina egna bikupor.',
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FKupor%2Fkupdetaljer.png?alt=media&token=a2d31b80-28c7-4aa1-b683-c6cf678d84ed'
      }
    ]
  },
  {
    id: 'bivax',
    title: 'BiVax',
    description: 'Vaxmellanväggar och inbyte av eget vax.',
    href: '/bivax',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2Fbi1.jpg.jpeg?alt=media&token=5d209514-7a11-40d1-b729-026c38754af8',
    intro: 'Vi hanterar ditt bivax med omsorg. VAX i klump säljes, köpes eller bytes hela året.',
    groups: [
      {
        title: 'Vaxmellanväggar',
        blurb: 'Vi har vaxmellanväggar i alla vanliga format (Lågnormal, Svea, Keo, HLS, 1/2 LS, med flera storlekar) Drönarvax. Kontakta oss för aktuellt lager.',
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2Fbi1.jpg.jpeg?alt=media&token=5d209514-7a11-40d1-b729-026c38754af8'
      },
      {
        title: 'Inbyte av vax',
        blurb: 'Vi tar emot ditt rensade vax for inbyte mot nya mellanväggar eller försäljning.',
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fpress_maja.jpg.jpeg?alt=media&token=eba0b760-8ba4-4fff-a674-2a98a283f1ef'
      }
    ]
  },
  {
    id: 'burkar',
    title: 'Glas & Plastburkar',
    description: 'Burkar, lock, etiketter och presentkartonger.',
    href: '/burkar',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBurakar%2Fburkar1.PNG.png?alt=media&token=ccff5a2c-4c4b-43b2-8ba8-c04cada41a84',
    intro: 'Burkar - inte bara till honungsburkar utan även som syltburkar, inläggningsburkar, salvburkar m.m.',
    groups: [
      { 
        title: 'Honungsburkar i glas', 
        blurb: 'Burkar i en mängd olika storlekar och former, den klassiska i 700gr, 500gr, 350gr Både med plast och plåtlock, plåtlocken finns även med bimotiv. Vi har även etiketter till burkarna i olika utförande, kartonger till honungsburkar med och utan mellanfack, presentkartonger & påsar med bimotiv. Se katalogen för hela sortimentet och aktuella priser.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBurakar%2Fburkar1.PNG.png?alt=media&token=ccff5a2c-4c4b-43b2-8ba8-c04cada41a84' 
      },
      { 
        title: 'Sexkantsburkar & Dekorativa glas', 
        blurb: 'Sexkantsburkar i flera storlekar och småburkar. Nalleburkar, både i glas och som squezeflaska.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBurakar%2Fburkar3.PNG.png?alt=media&token=2535f241-28b6-4b67-9843-8659379579a4' 
      },
      { 
        title: 'Nalleburkar & Squezeflaskor', 
        blurb: 'Söta och praktiska alternativ för både barn och vuxna. Perfekt som present eller för daglig användning.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBurakar%2Fburkar4.PNG.png?alt=media&token=fc74c0cb-1d35-422d-908d-aab3fd1d70e7' 
      },
      { 
        title: 'Plastburkar & Hinkar', 
        blurb: 'Plastburkar från 250gr till 2kg. Vita plasthinkar 4-7-10 kg. Större kärl finns under honungshanteringen, med och utan kran i flera storlekar.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBurakar%2Fburkar5.PNG.png?alt=media&token=29d039aa-482f-49a4-9d6a-347db06210d5' 
      },
      { 
        title: 'Etiketter & Kartonger', 
        blurb: 'Gör din produkt komplett med professionella etiketter och snygga kartonger för transport eller gåvor.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBurakar%2Fburkar2.PNG.png?alt=media&token=d5001307-72b2-4d65-bd24-606bbcd74eb0' 
      },
      { 
        title: 'Lock med motiv', 
        blurb: 'Plåtlock i olika färger, även med vackra bimotiv för att lyfta utseendet på din honung.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBurakar%2Fburkar7.PNG.png?alt=media&token=64be3041-6ad0-4e09-b483-a6a2ad793933' 
      }
    ]
  },
  {
    id: 'bifor',
    title: 'Bifor & Invintring',
    description: 'Foder för en säker övervintring och Varroabekämpning.',
    href: '/bifor',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBifor%2Finvintring1.PNG.png?alt=media&token=eaaf0620-c563-4bb1-a759-1391f368f69f',
    intro: 'Allt för invintringen av Era bi.',
    groups: [
      { 
        title: 'Bifor', 
        blurb: 'Bifor: god hygien, rationell hantering, låg vattenhalt. Vi lagerför hinkar och dunkar.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBifor%2Finvintring1.PNG.png?alt=media&token=eaaf0620-c563-4bb1-a759-1391f368f69f',
        cta: 'Beställ i god tid för säker leverans.'
      },
      { 
        title: 'Foderballonger & Tillbehör', 
        blurb: 'Foderballonger med tillbehör och foderbräder i flera format för rationell utfodring.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBifor%2Finvintring2.PNG.png?alt=media&token=f780f705-274b-4084-867c-5ee23fa1ff66' 
      },
      { 
        title: 'Fodersystem', 
        blurb: 'Kompletta lösningar för invintring i flera kupformat.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBifor%2Finvintring3.PNG.png?alt=media&token=342cecf4-4ba9-4ea0-804d-eb2e41dc2da7' 
      },
      { 
        title: 'Foderlådor', 
        blurb: 'Praktiska foderlådor för enkel påfyllning och minimalt bi-spill.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBifor%2Finvintring4.PNG.png?alt=media&token=63bd0a0a-1f07-419a-ad58-ec953d731f9f' 
      },
      { 
        title: 'Varroabekämpning', 
        blurb: 'Ett nödvändigt arbete med syror eller bekämpningsmedel för friska samhällen.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBifor%2Finvintring5.PNG.png?alt=media&token=b56c0fe7-3205-4f13-b3f2-1e6044b03184' 
      }
    ]
  },
  {
    id: 'verktyg',
    title: 'Verktyg',
    description: 'Rökpustar, kupknivar och allt du behöver i bigården.',
    href: '/verktyg',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2FNYPust.png?alt=media&token=250e0831-c42b-46f3-9bda-79982723c7b5',
    intro: 'Allt du behöver för arbetet i bigården.',
    groups: [
      { 
        title: 'Rökpustar', 
        blurb: 'Rökpustar i flera utförande och prislägen, även bränsle och lösa bälgar.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2FNYPust.png?alt=media&token=250e0831-c42b-46f3-9bda-79982723c7b5' 
      },
      { 
        title: 'Biborstar & Kupknivar', 
        blurb: 'Biborstar och kupknivar i flera utförande och lite andra verktyg inklusive den oumbärliga kaktången.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fborst.png?alt=media&token=29818147-b129-4f7f-985f-533e71aa8935' 
      }
    ]
  },
  {
    id: 'skyddsklader',
    title: 'Skyddskläder',
    description: 'Overaller, jackor och handskar för säker hantering.',
    href: '/skyddsklader',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2FSkydd_2.jpg?alt=media&token=6a86d05d-ea9a-40b7-99fe-ab02ab841927',
    intro: 'Slöjor finns i flera utföranden: Lösa hattslöjor, anorak med hattslöja eller huva. Ett litet urval ur vårt sortiment: Overall med och utan huva, biodlarebyxor, samt sist men inte minst handskar i flera material. Besök oss gärna för att prova vilket utförande och vilken storlek som passar Er bäst.',
    groups: [
      { 
        title: 'Handskar i flera material', 
        blurb: 'Säkert skydd för händerna i flera olika material och storlekar.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2FSkydd_1.jpg?alt=media&token=9e528416-4079-4ba7-9011-72a4bf6a39c0' 
      },
      { 
        title: 'Skyddskläder i flera utföranden', 
        blurb: 'Ett brett sortiment av skyddskläder redo för provning i butiken.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2FSkydd_2.jpg?alt=media&token=6a86d05d-ea9a-40b7-99fe-ab02ab841927' 
      },
      { 
        title: 'Anorak med hattslöja', 
        blurb: 'Smidiga anoraker med inbyggt skydd för ansiktet för snabbt arbete i bigården.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2FSkydd_3.jpg?alt=media&token=98df2685-8ad4-44a4-9551-07572fe3ced8' 
      },
      { 
        title: 'Lösa hattslöjor', 
        blurb: 'Klassiska skydd som enkelt kombineras med egna kläder.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2FSkydd_4.jpg?alt=media&token=fde8d0ca-298f-4f2d-9c4e-6c4b0f723422' 
      },
      { 
        title: 'Jackor & Anoraker i flera färger', 
        blurb: 'Bekväma skyddsplagg som ger god rörelsefrihet.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2FSkydd_5.jpg?alt=media&token=41bfae26-fe69-45e4-9674-1c78590a058d' 
      },
      { 
        title: 'Vita skyddsanoraker', 
        blurb: 'Lätta och luftiga kläder för varma sommardagar hos bina.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2FSkydd_6.jpg?alt=media&token=1d0d07f7-cc7c-433b-a8b4-fc10e2740095' 
      },
      { 
        title: 'Overaller för vuxna', 
        blurb: 'Heltäckande skydd med eller utan huva för maximal trygghet.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2Fskydd_7.jpg?alt=media&token=30d4bc99-0c88-4e71-a0c6-4cad6f01f51e' 
      },
      { 
        title: 'Skyddskläder för barn', 
        blurb: 'Vi har även mindre storlekar så att hela familjen kan vara med i bigården.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2FSkydd_8.jpg?alt=media&token=09eb9761-bcda-40e9-bd95-a9f958854b71' 
      },
      { 
        title: 'Biodlarbyxor', 
        blurb: 'Gedigna och slitstarka byxor anpassade för biodling.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2Fskydd_9.jpg?alt=media&token=b93e2f6b-15ab-4d2f-bbc0-67ff00fcd25b' 
      },
      { 
        title: 'Förkläde i kraftig plastväv till avtäckning/slungning', 
        blurb: 'Praktiskt skydd som är lätt att hålla rent under honungsarbetet.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkyddskl%C3%A4der%2Fskyddsklader1.png?alt=media&token=fcdda5bf-ec87-4da0-9d9d-67fbd7e54991' 
      }
    ]
  },
  {
    id: 'ramar',
    title: 'Ramar',
    description: 'Spikade eller ospikade ramar i alla standardformat.',
    href: '/ramar',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FRamar%2Fram_1.jpg?alt=media&token=af2762cc-296f-4ca6-8ebf-38da7be785ee',
    intro: 'Allt du behöver för dina ramar – från listverk och vax till spärrgaller och lådor.',
    groups: [
      { 
        title: 'Ramlist, spik, tråd, ramform m.m. Allt för att tillverka egna ramar', 
        blurb: 'Högkvalitativa material för dig som föredrar att sätta ihop dina ramar själv.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FRamar%2Fram_1.jpg?alt=media&token=af2762cc-296f-4ca6-8ebf-38da7be785ee' 
      },
      { 
        title: 'Vaxkakor i alla vanligt förekommande mått (vax i klump bytes till kakor hela året)', 
        blurb: 'Mellanväggar av högsta kvalitet för dina ramar. Vi tar även emot vaxklumpar för inbyte.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FRamar%2Fvax.jpg?alt=media&token=382add97-bb31-4b1f-a2df-850bbe4db735' 
      },
      { 
        title: 'Skattlådor', 
        blurb: 'Robusta och välgjorda skattlådor för dina bisamhällen.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FRamar%2Fskattlada.jpg?alt=media&token=f980f6aa-e11e-4e0f-b884-bf59dff50f49' 
      },
      { 
        title: 'Täckskivor, täckglas, avdelningsluckor, vertikala spärrgaller m.m. flera format', 
        blurb: 'Ett brett urval av detaljer för att anpassa och komplettera din kupa.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FRamar%2Ftackskiv.jpg?alt=media&token=49cb86b9-e712-4d1d-b95e-1e2d22058576' 
      },
      { 
        title: 'Spärrgaller i flera olika mått. av plast eller metall, med och utan träram', 
        blurb: 'Håll drottningen där hon ska vara med våra effektiva spärrgaller.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FRamar%2Fsparrg.jpg?alt=media&token=157f1ec1-7fe0-425e-bee4-fe9c411ffa21' 
      },
      { 
        title: 'Drottningfällor, pollenfälla.', 
        blurb: 'Specialverktyg för avel och insamling i bigården.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FRamar%2Fdrottfalla.jpg?alt=media&token=72e7d8f7-2758-46ec-b4a8-f975f6c02b34' 
      }
    ]
  },
  {
    id: 'skattning',
    title: 'Skattning',
    description: 'Allt du behöver när det är dags att skörda.',
    href: '/skattning',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkattning%2Fnedladdning%20(3).png?alt=media&token=28de4cab-da5d-43f3-9803-563d271c034a',
    intro: 'Effektiva verktyg för att ta hand om skörden på bästa sätt.',
    groups: [
      { 
        title: 'Skördedags - Bitömmarebottnar i flera utförande och storlekar', 
        blurb: 'Smidiga bitömmarebottnar som underlättar vid skörd genom att tömma skattlådorna på bin.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkattning%2Fnedladdning%20(3).png?alt=media&token=28de4cab-da5d-43f3-9803-563d271c034a' 
      },
      { 
        title: 'Eller lösa bitömmare för egna byggen.', 
        blurb: 'Vi har flera modeller av lösa bitömmare för dig som vill bygga dina egna bottnar.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FSkattning%2Fnedladdning.png?alt=media&token=3ebacdae-2ea3-42d2-8e9d-021f3caaa4fa' 
      }
    ]
  },
  {
    id: 'drottningodling',
    title: 'Drottningodling',
    description: 'Utrustning för avel och drottningframställning.',
    href: '/drottningodling',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FDrottning%2Fdrott2.png?alt=media&token=dbc85ca3-12e2-4486-b68d-d45468ba2919',
    intro: 'Allt för lyckad drottningodling: parningskupor, cellkoppar och foder.',
    groups: [
      { 
        title: 'Foder för drottningodling', 
        blurb: 'Apifonda och Nektapoll för stimulans och stödfoder vid drottningodling.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FDrottning%2Fdrottf1.png?alt=media&token=06d8a2c9-acbd-442a-931f-f0acdb572a1a' 
      },
      { 
        title: 'Parningskupor', 
        blurb: 'Apidea och andra parningskupor i trä eller plast för lyckad parning och övervintring.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FDrottning%2Fdrott2.png?alt=media&token=dbc85ca3-12e2-4486-b68d-d45468ba2919' 
      },
      { 
        title: 'Odlingssystem', 
        blurb: 'Cellkoppar, hållare och skyddsburar för effektiv drottningframställning.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FDrottning%2Fdrott3.png?alt=media&token=021e3f1e-c78c-46dd-b67a-eedc3dcb954d' 
      },
      { 
        title: 'Tillbehör & Märkning', 
        blurb: 'Märkpennor, fångstburar, pipetter och märkplattor för hantering av drottningar.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FDrottning%2Fdrott4.png?alt=media&token=fe3df202-9767-4eb9-a1c9-b99c277dae93' 
      }
    ]
  },
  {
    id: 'litteratur',
    title: 'Litteratur',
    description: 'Böcker och facklitteratur.',
    href: '/litteratur',
    image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FLitteratur%2Fnedladdning.png?alt=media&token=87f1636d-bae4-47e6-82cb-d5d7b297ed4b',
    intro: 'Här hittar du ett brett urval av biodlingslitteratur.',
    groups: [
      { 
        title: 'Litteratur', 
        blurb: 'Facklitteratur, handböcker och faktaböcker för biodlare på alla nivåer.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FLitteratur%2Fnedladdning.png?alt=media&token=87f1636d-bae4-47e6-82cb-d5d7b297ed4b' 
      }
    ]
  }
];
