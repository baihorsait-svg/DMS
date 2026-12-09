// ELENCO DOCUMENTI - modifica questo file per aggiungere/cambiare documenti.
// Campi: [id, id_padre, descrizione, tipo, stato, utente, file_pdf (nella cartella pdf/) oppure null]
// DATES: data per id. I file PDF vanno copiati nella cartella pdf/.
const U1="Andrea Pitti",U2="Antonello Giuliano";
// id, parent, descr, type, status, user, file(key in PDFS), part
const DOCS=[
 ["40042940",null,"504501 - Linea Box ATS8","Generic Document","In Work",U1,null],
 ["40042940f","40042940","SCHEDA_LINEA_504501_BOX_ATS8","Scheda Tecnica Linea","In Work",U1,"SCHEDA_LINEA_504501_BOX_ATS8.pdf"],
 ["40042942","40042940","MACHINE SETTING PARAMETERS","Generic Document","In Work",U1,null],
 ["40043030","40042942","MSP_12028_SALD.WELLER_A0307.3","Machine Setting Par","In Work",U1,"MSP_12028_SALD.WELLER_A0307.3.pdf"],
 ["40043028","40042942","MSP_12073_TEBO SINTA_A0715","Machine Setting Par","In Work",U1,"MSP_12073_TEBO SINTA_A0715.pdf"],
 ["40042973","40042942","MSP_18008_ATS8_A0801","Machine Setting Par","In Work",U2,"MSP_18008_ATS8_A0801.pdf"],
 ["40042941","40042940","REACTION PLANS","Generic Document","In Work",U1,null],
 ["40042978","40042941","RPL_12028_WXP120_A0307.3","Reaction Plans","In Work",U1,"RPL_12028_WXP120_A0307.3.pdf"],
 ["40042974","40042941","RPL_18008_ATS8_A0801","Reaction Plans","In Work",U2,"RPL_18008_ATS8_A0801.pdf"],
 ["40043035","40042940","WIN_900180B005-6_00","Work Instruction","In Work",U1,"WIN_900180B005-6_00.pdf"],
 ["40043100",null,"504502 - Linea Confezionamento FP2","Generic Document","In Work",U1,null],
 ["40043101","40043100","MSP_21040_INCARTONATRICE_FP2_A0902","Machine Setting Par","Released",U1,"MSP_21040_INCARTONATRICE_FP2_A0902.pdf"],
 ["40043102","40043100","MSP_21055_ETICHETTATRICE_ZEBRA_A0910","Machine Setting Par","Released",U2,"MSP_21055_ETICHETTATRICE_ZEBRA_A0910.pdf"],
];
const DATES={"40043030":"03/07/2025","40043028":"15/07/2025","40042973":"01/08/2025","40042978":"03/07/2025","40042974":"01/08/2025","40043035":"01/10/2025","40043101":"02/09/2025","40043102":"10/09/2025","40042940f":"01/09/2025"};
const SIZES={"MSP_12028_SALD.WELLER_A0307.3.pdf": 4660, "RPL_12028_WXP120_A0307.3.pdf": 3943, "RPL_18008_ATS8_A0801.pdf": 3993, "WIN_900180B005-6_00.pdf": 3599, "MSP_21055_ETICHETTATRICE_ZEBRA_A0910.pdf": 4492, "MSP_18008_ATS8_A0801.pdf": 4653, "SCHEDA_LINEA_504501_BOX_ATS8.pdf": 2926, "MSP_12073_TEBO SINTA_A0715.pdf": 4558, "MSP_21040_INCARTONATRICE_FP2_A0902.pdf": 4389};
