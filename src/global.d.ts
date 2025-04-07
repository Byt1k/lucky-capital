declare global {
    interface String {
        toCapitalizeString(): string
    }

    interface Number {
        toMoney(): number
    }
}

export {}
