export class Inventario {
    constructor(){
        this.vehiculos = []
    }

    agregarVehiculo(vehiculo){
        this.vehiculos.push(vehiculo);
    }

    buscarVehiculo(placa){
        return this.vehiculos.find(vehiculo => vehiculo.placa == placa);
    }

    eliminarVehiculo(placa){
        let indice = 0;
        while (this.vehiculos[indice].placa =! placa) {
            indice++;
        }
        let temp = this.vehiculos[indice];
        this.vehiculos.splice(indice, 1);
        return temp;
    }

    listarVehiculos(){
        let lista = "";
        let indice = 0;
        while (this.vehiculos.length > indice) {
            lista = `Placa : ${this.vehiculos[i].placa}
            Marca : ${this.vehiculos[i].marca}
            Modelo : ${this.vehiculos[i].modelo}
            `;
            indice++;
        }
        return lista;
    }
}