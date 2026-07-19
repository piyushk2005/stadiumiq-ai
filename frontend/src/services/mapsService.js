// Loaded via a plain <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_KEY&callback=initParkingMap">
// on parking.html. This module holds the callback Google Maps calls once loaded.
export function initParkingMap() {
  const el = document.getElementById("parking-map");
  if (!el || !window.google) return;
  new google.maps.Map(el, {
    center: { lat: 40.4406, lng: -79.9959 }, // placeholder — set to your venue
    zoom: 15,
  });
}
window.initParkingMap = initParkingMap; // Google Maps needs this on window
