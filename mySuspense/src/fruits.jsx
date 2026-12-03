function fetchFruitData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(['Apple', 'Banana', 'Cherry']);
        }, 1000);
    });
}

let fruitResource = {
    data: null,
    promise: null,

    read() {
        if (this.data !== null) {
            return this.data;
        }

        if (this.promise === null) {
            this.promise = fetchFruitData().then(result => {
                this.data = result;
            });
        }

        throw this.promise;
    }
};

function MyFruits() {
    const fruits = fruitResource.read();

    return (
        <div>
            <h2>My Favorite Fruits</h2>
            <ul>
                {fruits.map((fruit, index) => (
                    <li key={index}>{fruit}</li>
                ))}
            </ul>
        </div>
    );
}
export default MyFruits