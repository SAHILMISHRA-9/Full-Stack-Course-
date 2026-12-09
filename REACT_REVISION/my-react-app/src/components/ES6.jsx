class Car{
    constructor(name){
        this.brand=name;
    }
    present(){
        return 'I have a '+ this.brand;
    }
}
// Car("Volkwagen")
// const myCar= new Car("Ford")
// myCar.present()

class Model extends Car{
    constructor(name,model){
        super(name)
        this.mod=model
    }
    show(){
        return this.present() + 'it is a '+ this.mod
    }
}

const myCar=new Model("Ford","Mustang")
myCar.show()