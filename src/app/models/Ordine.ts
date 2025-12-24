export interface Ordine {
idStorico: any;
    idOrdine: number;
    dataOrdine: string;
    status: string;
    prodotto: {
      idProdotto: number;
      nome: string;
      prezzo: number;
    };
    totale: number;
    metodoPagamento: string;
    idCliente: number;
    
  }