function cauculaBhaskara(a, b, c){
    delta = b*b - 4 * a * c
    x1 = (-b + Math.sqrt(delta))/2*a
    x2 = (-b + Math.sqrt(delta))/2*a

    console.log("x1: ", x1, "x2 ", x2);
}

const PI  = 3.14
module.exports = {cauculaBhaskara, PI}

