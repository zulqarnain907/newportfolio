import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: "JavaScript";
}

const examples: CodeExample[] = [
  {
    title: "What is Geolocation API?",
    description:
      "Geolocation API allows websites to get the user's geographical location (with permission).",
    language: "JavaScript",
    code: `// GEOLOCATION API - Get user's location
// Requires USER PERMISSION!

// What is Geolocation?
// - Gets user's current position (latitude, longitude)
// - Requires user permission (browser prompts)
// - Uses GPS, WiFi, or IP address
// - Works on desktop and mobile

// Privacy:
// - User MUST grant permission
// - Only works on HTTPS (secure context)
// - User can deny permission
// - User can revoke permission anytime

// Common uses:
// - Maps (Google Maps, etc.)
// - Location-based services
// - Weather apps (local weather)
// - Delivery apps
// - Fitness tracking`,
  },
  {
    title: "Getting User Location",
    description:
      "Learn how to request and get the user's location.",
    language: "JavaScript",
    code: `// Getting User Location

// Basic: Get current position
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      // Success callback
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      
      console.log("Latitude:", latitude);
      console.log("Longitude:", longitude);
      
      // Use the location
      showOnMap(latitude, longitude);
    },
    (error) => {
      // Error callback
      console.error("Error:", error.message);
      
      switch(error.code) {
        case error.PERMISSION_DENIED:
          console.log("User denied permission");
          break;
        case error.POSITION_UNAVAILABLE:
          console.log("Location unavailable");
          break;
        case error.TIMEOUT:
          console.log("Request timed out");
          break;
      }
    },
    {
      // Options
      enableHighAccuracy: true, // Use GPS
      timeout: 5000, // 5 seconds
      maximumAge: 0 // Don't use cached position
    }
  );
} else {
  console.log("Geolocation not supported");
}

// Example: Simple location getter
function getLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation not supported"));
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        });
      },
      (error) => {
        reject(error);
      }
    );
  });
}

// Use it
getLocation()
  .then(location => {
    console.log("Location:", location);
  })
  .catch(error => {
    console.error("Failed:", error.message);
  });`,
  },
  {
    title: "Position and Coordinates",
    description:
      "Understanding the position object and coordinate data.",
    language: "JavaScript",
    code: `// Position and Coordinates

// Position Object Structure:
// {
//   coords: {
//     latitude: 40.7128,      // North/South
//     longitude: -74.0060,    // East/West
//     accuracy: 65.7,         // Meters
//     altitude: null,         // Meters (if available)
//     altitudeAccuracy: null, // Meters (if available)
//     heading: null,          // Direction (if moving)
//     speed: null             // Speed in m/s (if moving)
//   },
//   timestamp: 1234567890     // When captured
// }

// Example: Display all coordinates
function showLocationDetails(position) {
  const coords = position.coords;
  
  console.log("Latitude:", coords.latitude);
  console.log("Longitude:", coords.longitude);
  console.log("Accuracy:", coords.accuracy + " meters");
  
  if (coords.altitude !== null) {
    console.log("Altitude:", coords.altitude, "meters");
  }
  
  if (coords.heading !== null) {
    console.log("Heading:", coords.heading, "degrees");
  }
  
  if (coords.speed !== null) {
    console.log("Speed:", coords.speed, "m/s");
  }
  
  console.log("Timestamp:", new Date(position.timestamp));
}

// Example: Calculate distance between two points
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;
  
  return distance.toFixed(2); // km
}

// Use it
getLocation().then(myLocation => {
  const destination = { lat: 51.5074, lon: -0.1278 }; // London
  
  const dist = calculateDistance(
    myLocation.latitude,
    myLocation.longitude,
    destination.lat,
    destination.lon
  );
  
  console.log("Distance:", dist, "km");
});

// Example: Reverse geocoding (lat/lng to address)
async function getAddress(lat, lng) {
  const response = await fetch(
    \`https://api.mapbox.com/geocoding/v5/mapbox.places/\${lng},\${lat}.json?access_token=YOUR_TOKEN\`
  );
  
  const data = await response.json();
  return data.features[0]?.place_name || "Unknown location";
}

// Use it
getLocation().then(async location => {
  const address = await getAddress(location.latitude, location.longitude);
  console.log("Address:", address);
});`,
  },
  {
    title: "Watching Position Changes",
    description:
      "Track user's location continuously as it changes.",
    language: "JavaScript",
    code: `// Watching Position Changes

// watchPosition() - Continuously track location
// Unlike getCurrentPosition() which gets location once

// Example 1: Simple watch
let watchId;

function startTracking() {
  watchId = navigator.geolocation.watchPosition(
    (position) => {
      console.log("Updated location:", position.coords.latitude, position.coords.longitude);
    },
    (error) => {
      console.error("Error:", error.message);
    },
    {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0
    }
  );
}

function stopTracking() {
  if (watchId) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }
}

// Start tracking when page loads
startTracking();

// Stop tracking when leaving page
window.addEventListener("beforeunload", stopTracking);

// Example 2: Track user movement
const tracker = {
  positions: [],
  watchId: null,
  
  start() {
    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        this.positions.push({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          timestamp: position.timestamp
        });
        
        this.updateUI(position);
      },
      (error) => console.error(error)
    );
  },
  
  stop() {
    if (this.watchId) {
      navigator.geolocation.clearWatch(this.watchId);
    }
  },
  
  updateUI(position) {
    const coords = position.coords;
    document.querySelector("#latitude").textContent = coords.latitude;
    document.querySelector("#longitude").textContent = coords.longitude;
    document.querySelector("#accuracy").textContent = coords.accuracy + "m";
  }
};

tracker.start();

// Example 3: Fitness tracking app
const fitnessApp = {
  route: [],
  isTracking: false,
  
  startWorkout() {
    this.isTracking = true;
    this.route = [];
    
    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        const point = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          time: Date.now()
        };
        
        this.route.push(point);
        this.calculateDistance();
      },
      (error) => console.error(error),
      { enableHighAccuracy: true }
    );
  },
  
  stopWorkout() {
    this.isTracking = false;
    navigator.geolocation.clearWatch(this.watchId);
    
    const stats = this.getWorkoutStats();
    console.log("Workout complete:", stats);
  },
  
  calculateDistance() {
    let totalDistance = 0;
    
    for (let i = 1; i < this.route.length; i++) {
      const prev = this.route[i - 1];
      const curr = this.route[i];
      
      totalDistance += calculateDistance(prev.lat, prev.lng, curr.lat, curr.lng);
    }
    
    document.querySelector("#distance").textContent = totalDistance.toFixed(2) + " km";
  },
  
  getWorkoutStats() {
    return {
      points: this.route.length,
      distance: this.calculateDistance()
    };
  }
};

// Start workout
fitnessApp.startWorkout();

// Stop after 30 minutes
setTimeout(() => fitnessApp.stopWorkout(), 30 * 60 * 1000);`,
  },
  {
    title: "Practical Geolocation Examples",
    description:
      "Real-world examples of using the Geolocation API.",
    language: "JavaScript",
    code: `// Practical Geolocation Examples

// Example 1: Show user on map
function showUserOnMap() {
  getLocation()
    .then(location => {
      // Use with Google Maps
      const mapUrl = \`https://www.google.com/maps?q=\${location.latitude},\${location.longitude}\`;
      window.open(mapUrl, "_blank");
      
      // Or display in app
      const map = new google.maps.Map(document.getElementById("map"), {
        center: { lat: location.latitude, lng: location.longitude },
        zoom: 15
      });
      
      new google.maps.Marker({
        position: { lat: location.latitude, lng: location.longitude },
        map: map
      });
    })
    .catch(error => {
      console.error("Could not get location:", error.message);
    });
}

// Example 2: Find nearby places
async function findNearbyPlaces(lat, lng, type = "restaurant") {
  const response = await fetch(
    \`https://api.mapbox.com/geocoding/v5/mapbox.places/\${lng},\${lat}.json?types=\${type}&radius=1000&limit=10\`
  );
  
  const data = await response.json();
  return data.features.map(place => ({
    name: place.text,
    address: place.place_name,
    distance: calculateDistance(lat, lng, place.center[1], place.center[0])
  }));
}

// Use it
getLocation().then(location => {
  findNearbyPlaces(location.latitude, location.longitude, "restaurant")
    .then(places => {
      console.log("Nearby restaurants:", places);
    });
});

// Example 3: Weather based on location
async function getLocalWeather() {
  try {
    const location = await getLocation();
    
    const response = await fetch(
      \`https://api.openweathermap.org/data/2.5/weather?lat=\${location.latitude}&lon=\${location.longitude}&appid=YOUR_KEY&units=metric\`
    );
    
    const weather = await response.json();
    
    return {
      temp: weather.main.temp,
      description: weather.weather[0].description,
      city: weather.name
    };
    
  } catch (error) {
    console.error("Weather error:", error);
    return null;
  }
}

// Use it
getLocalWeather().then(weather => {
  if (weather) {
    console.log(\`\${weather.city}: \${weather.temp}°C - \${weather.description}\`);
  }
});

// Example 4: Delivery tracking
const deliveryTracker = {
  driverLocation: null,
  
  startTrackingDriver(driverId) {
    // Poll driver's location every 5 seconds
    this.interval = setInterval(async () => {
      const response = await fetch(\`/api/drivers/\${driverId}/location\`);
      const location = await response.json();
      
      this.driverLocation = location;
      this.updateMap(location);
      
      // Calculate ETA
      const eta = this.calculateETA(location);
      document.querySelector("#eta").textContent = \`Arriving in \${eta} minutes\`;
    }, 5000);
  },
  
  stopTracking() {
    clearInterval(this.interval);
  },
  
  updateMap(location) {
    // Update marker on map
    const marker = new google.maps.Marker({
      position: { lat: location.lat, lng: location.lng },
      map: map
    });
  },
  
  calculateETA(driverLocation) {
    // Simplified ETA calculation
    return Math.floor(Math.random() * 10) + 1;
  }
};

// Start tracking
deliveryTracker.startTrackingDriver("driver123");

// Example 5: Geofencing (enter/exit area)
function checkGeofence(userLat, userLng, targetLat, targetLng, radius = 100) {
  const distance = calculateDistance(userLat, userLng, targetLat, targetLng);
  
  // Convert km to meters
  const distanceInMeters = distance * 1000;
  
  if (distanceInMeters <= radius) {
    console.log("User is within area!");
    return true;
  } else {
    console.log("User is outside area");
    return false;
  }
}

// Check if user is near a store
getLocation().then(location => {
  const storeLocation = { lat: 40.7128, lng: -74.0060 };
  
  const isNearStore = checkGeofence(
    location.latitude,
    location.longitude,
    storeLocation.lat,
    storeLocation.lng,
    500 // 500 meters
  );
  
  if (isNearStore) {
    console.log("You're near our store! Tap to check offers.");
  }
});`,
  },
];

interface Concept {
  icon: string;
  title: string;
  body: string;
  isCode?: boolean;
  code?: string;
}

const concepts: Concept[] = [
  {
    icon: "📍",
    title: "Geolocation",
    body: "Get user's location with permission. Uses GPS, WiFi, or IP address.",
  },
  {
    icon: "🔐",
    title: "Permission",
    body: "Requires user consent. Only works on HTTPS. User can deny access.",
    isCode: true,
    code: "navigator.geolocation.getCurrentPosition(\n  success,\n  error,\n  options\n);",
  },
  {
    icon: "🎯",
    title: "Coordinates",
    body: "Returns latitude, longitude, accuracy, altitude, speed, heading.",
  },
  {
    icon: "⚡",
    title: "Watch Position",
    body: "Continuous location tracking with watchPosition(). Clear with clearWatch().",
  },
];

export default function GeolocationAPIPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          Web APIs
        </span>
        <h1 className="text-4xl font-bold mb-3">Geolocation API</h1>
        <p className="text-indigo-200 text-base max-w-xl mx-auto leading-relaxed">
          Get user's geographical location with their permission.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5">Core Concepts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {concepts.map((c) => (
              <div key={c.title} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <div className="text-2xl mb-2">{c.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{c.title}</h3>
                {c.isCode ? (
                  <pre className="bg-gray-900 text-green-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed font-mono">{c.code}</pre>
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed">{c.body}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-xl font-bold text-gray-800">Examples</h2>
          {examples.map((ex, index) => (
            <div key={ex.title} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="flex items-center gap-3 px-6 pt-6 pb-2">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
                <div>
                  <h3 className="font-semibold text-gray-800 text-base">{ex.title}</h3>
                  <p className="text-gray-500 text-sm mt-0.5">{ex.description}</p>
                </div>
              </div>
              <div className="mx-6 mb-4 mt-3">
                <div className="flex items-center justify-between bg-gray-800 rounded-t-xl px-4 py-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-gray-400 text-xs font-mono">{ex.language}</span>
                </div>
                <pre className="bg-gray-900 text-gray-100 rounded-b-xl p-5 text-sm overflow-x-auto leading-relaxed font-mono whitespace-pre">{ex.code}</pre>
              </div>
              <div className="px-6 pb-5">
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-6.586-3.796A1 1 0 006.5 8.232v7.536a1 1 0 001.666.748l6.586-3.796a1 1 0 000-1.552z" />
                  </svg>
                  Try it Yourself
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}