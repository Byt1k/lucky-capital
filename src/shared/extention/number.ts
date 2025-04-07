Number.prototype.toMoney = function (): number {
    if (!this) {
        return this
    }
    return Math.floor(+this * 100) / 100
}