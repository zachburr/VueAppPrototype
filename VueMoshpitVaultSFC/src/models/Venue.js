class Venue {
    constructor(name, address = '', latitude = null, longitude = null) {
        this.name = name;
        this.address = address;
        this.latitude = latitude;
        this.longitude = longitude;
    }
}

export { Venue };