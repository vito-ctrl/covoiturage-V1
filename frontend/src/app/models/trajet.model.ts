import {StatutTrajet, PointArret} from './point-arret.model'

export interface Trajet {
    id : number,
    placesProposees : number,
    statut : StatutTrajet,
    conducteurId : number,
    vehiculeId : number,
    pointArret : PointArret[],
    villeDepart : string,
    villeArrivee : string,
    dateDepart : string,
    placesRestantes: number
}