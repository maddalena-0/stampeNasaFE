export interface OrdineAdmin {
  idStorico: number; // La chiave della riga d'ordine
  quantita: number;  // La quantità del prodotto in questa riga
  
  // Oggetti annidati dal backend
  prodotto: ProdottoMini;
  cliente: UtenteCliente; // Oggetto Cliente Arricchito
  ordine: OrdineDettaglio; // Oggetto Ordine Completo
}
  export interface UtenteCliente {
    nome: string;
    cognome: string;
    email: string;
    
}

export interface OrdineDettaglio {
    idOrdine: number;
    dataOrdine: string;
    status: string; 
    totale: number;
    metodoPagamento: string;
   
}

export interface ProdottoMini {
    idProdotto: number;
    nome: string;
    prezzo: number;
    
}



   