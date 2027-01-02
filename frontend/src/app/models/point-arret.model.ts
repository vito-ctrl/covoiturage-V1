export interface PointArret {
    id : number,
    ville : string,
    heurePassage : string,
    prixDepuisDepart : number,
    ordre : number
}

export enum StatutTrajet {
    PUBLIE = 'PUBLIE', 
    COMPLET = 'COMPLET', 
    TERMINE = 'TERMINE', 
    ANNULE = 'ANNULE'
}
