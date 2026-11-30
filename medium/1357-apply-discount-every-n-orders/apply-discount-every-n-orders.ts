class Cashier {
    private price: Map<number, number>;
    private n: number;
    private discount: number;
    private customId: number;

    constructor(
        n: number,
        discount: number,
        products: number[],
        prices: number[],
    ) {
        this.n = n;
        this.discount = discount;
        this.customId = 0;
        this.price = new Map<number, number>();

        for (let i = 0; i < products.length; i++) {
            this.price.set(products[i], prices[i]);
        }
    }

    getBill(product: number[], amount: number[]): number {
        this.customId++;
        let payment = 0.0;

        for (let i = 0; i < product.length; i++) {
            payment += this.price.get(product[i])! * amount[i];
        }

        if (this.customId % this.n === 0) {
            payment -= (payment * this.discount) / 100.0;
        }

        return payment;
    }
}