
import { Category, SiteInfo } from './types';

export const SITE_INFO: SiteInfo = {
  phone: '0708-95 50 30',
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
        blurb: 'Avtäckningsrulle, kniv, perforator, honungskam och elektriska avtäckningsverktyg.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Favtack_2.jpg.jpeg?alt=media&token=1c2135cd-cc4c-40b3-bc2a-f1902b331111' 
      },
      { 
        title: 'Avtäckningsbricka', 
        blurb: 'Stabil och praktisk bricka för avtäckningsarbetet.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2F%20.jpg.jpeg?alt=media&token=ab0feb9d-8780-4346-bb56-18ac973880b0' 
      },
      { 
        title: 'Honungspress & Vaxsmältare', 
        blurb: 'Honungspress för motsträviga kakor och den sista honungen i avtäckningsvaxet. Som sen lämpligen hamnar i vaxsmältaren (vaxmaja) för att få fram vackra och rena vaxklumpar för valsning.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fpress_maja.jpg.jpeg?alt=media&token=eba0b760-8ba4-4fff-a674-2a98a283f1ef' 
      },
      { 
        title: 'Honungsslungor', 
        blurb: 'Vi har alltid ett par standardslungor som en del reservdelar och tillbehör i lager. Övriga slungor, honungspumpar, avtäckningsmaskiner och liknande mer avancerad och dyrare utrustning är beställningsvara.', 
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
        blurb: 'Refraktometer i olika prisklasser, skumslev och datumstämpel.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Frefraktometer_600.jpg.jpeg?alt=media&token=1b8f2338-69ae-4904-ba25-b656082e22ab' 
      },
      { 
        title: 'Honungsburkar & Glas', 
        blurb: 'Honungsburkar i flera olika utförande, från den klassiska 700g burken, 500g, 350g, 50g och sexkantiga glasburkar i flera storlekar. Även plastburkar från 250g till 2kg.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fburk.jpg.jpeg?alt=media&token=5ee05306-b5dd-420f-ae47-f39c80b530a7' 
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
        blurb: 'Foderballonger med tillbehör och foderbräder i olika format för rationell utfodring.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FBifor%2Finvintring2.PNG.png?alt=media&token=f780f705-274b-4084-867c-5ee23fa1ff66' 
      },
      { 
        title: 'Fodersystem', 
        blurb: 'Kompletta lösningar för invintring i olika kupformat.', 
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
        blurb: 'Rökpustar i olika utförande och prislägen, även bränsle och lösa bälgar.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2FNYPust.png?alt=media&token=250e0831-c42b-46f3-9bda-79982723c7b5' 
      },
      { 
        title: 'Biborstar & Kupknivar', 
        blurb: 'Biborstar och kupknivar i olika utförande och lite andra verktyg inklusive den oumbärliga kaktången.', 
        image: 'https://firebasestorage.googleapis.com/v0/b/studio-7709662742-59a36.firebasestorage.app/o/BI%20SVEDALA%2FHonung%2Fborst.png?alt=media&token=29818147-b129-4f7f-985f-533e71aa8935' 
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
  }
];
