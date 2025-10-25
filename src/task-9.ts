interface Container<T>{
    items: T[],
    addItem: (item: T) => void ,
    getItem: (index: number) => T
}

const numberContainer: Container<number> = {
    items: [1,2,3],
    addItem(item: number) {
        this.items.push(item);
    },
    getItem(index: number) {
        return this.items[index]
    }
}
