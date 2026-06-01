mapboxgl.accessToken = mapToken;

const coordinates = (listing.geometry && listing.geometry.coordinates && listing.geometry.coordinates.length === 2)
    ? listing.geometry.coordinates
    : [77.2090, 28.6139]; // Fallback to New Delhi coordinates

const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    zoom: 10,
    center: coordinates,
});

map.addControl(new mapboxgl.NavigationControl());

const marker = new mapboxgl.Marker({ color: '#fe424d' })
    .setLngLat(coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<h5>${listing.title}</h5><p>Exact location provided after booking</p>`
        )
    )
    .addTo(map);
