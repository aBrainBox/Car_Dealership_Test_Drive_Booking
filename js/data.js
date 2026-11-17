/**
 * PORSCHE INDIA - VEHICLE & SHOWROOM DATA ENGINE 2026
 * Contains sample model datasets, showroom locations, offers, services and localStorage sync state.
 * Note: Prices, specs and availability are demonstration data.
 */

const PORSCHE_DATA = {
  vehicles: [
    {
      id: "911-gt3-rs",
      name: "911 GT3 RS",
      headline: "Motorsport DNA. Pure Aerodynamic Mastery.",
      category: "Sports Cars",
      badge: "Flagship Track Weapon",
      priceDemo: "₹ 3.51 Cr*",
      priceNum: 35100000,
      fuelType: "Petrol",
      transmission: "7-Speed Porsche Doppelkupplung (PDK)",
      acceleration: "3.2s (0-100 km/h)",
      topSpeed: "296 km/h",
      power: "525 PS / 386 kW",
      torque: "465 Nm @ 6,300 rpm",
      efficiency: "7.4 km/l (WLTP Combined)",
      engine: "4.0L Naturally Aspirated Boxer 6",
      drivetrain: "Rear-Wheel Drive (RWD) with DRS",
      heroImage: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1600&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1530906358829-e84b2769270f?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1200&q=85"
      ],
      exteriorImages: [
        "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
      ],
      interiorImages: [
        "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1534093607318-f025413f49cb?auto=format&fit=crop&w=900&q=80"
      ],
      colors: [
        { name: "Arctic Grey", hex: "#73787F", image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=85" },
        { name: "Guards Red", hex: "#D62835", image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=85" },
        { name: "Racing Yellow", hex: "#F5C21B", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85" },
        { name: "Deep Obsidian", hex: "#101114", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85" }
      ],
      description: "The 911 GT3 RS is designed for uncompromised performance. With active aerodynamics, carbon-fiber reinforced plastic (CFRP) body panels, and a central radiator concept borrowed directly from the Le Mans-winning 911 RSR, it obliterates circuit lap times while maintaining street legality.",
      safetyFeatures: ["Porsche Ceramic Composite Brake (PCCB)", "Full Bucket Seats in CFRP with 6-point racing harness", "Porsche Stability Management (PSM) with multi-stage switch-off", "Integrated Roll Cage Protection System", "Ultra-High Performance Bi-LED Matrix Headlights"],
      techFeatures: ["Steering wheel-mounted rotary dials for DRS, PTV+, and 4-way damper compression/rebound", "Porsche Track Precision App with telemetry overlay", "Burmester® High-End Surround Sound System option", "PCM 6.0 with Apple CarPlay and Android Auto wireless"],
      financeEstimate: { emi: "₹ 3,92,400 / month*", tenure: "60 Months", downPayment: "₹ 70,00,000*" }
    },
    {
      id: "taycan-turbo-s",
      name: "Taycan Turbo S",
      headline: "Electrified Soul. Instantaneous G-Force.",
      category: "Electric Vehicles",
      badge: "All-Electric Hyper Saloon",
      priceDemo: "₹ 2.52 Cr*",
      priceNum: 25200000,
      fuelType: "Electric",
      transmission: "2-Speed Transmission on Rear Axle",
      acceleration: "2.4s (0-100 km/h with Launch Control)",
      topSpeed: "260 km/h",
      power: "952 PS / 700 kW (Overboost)",
      torque: "1,110 Nm",
      efficiency: "630 km Range (WLTP City)",
      engine: "Dual Permanent Magnet Synchronous Motors (800V Architecture)",
      drivetrain: "All-Wheel Drive (AWD) with Porsche Torque Vectoring Plus",
      heroImage: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1526726538690-5cbf956ae2fd?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=85"
      ],
      exteriorImages: [
        "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=900&q=80"
      ],
      interiorImages: [
        "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80"
      ],
      colors: [
        { name: "Frozen Blue Metallic", hex: "#6F8E9C", image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85" },
        { name: "Carrara White", hex: "#F4F4F2", image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=85" },
        { name: "Volcano Grey", hex: "#35383D", image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1200&q=85" }
      ],
      description: "With 952 PS and an ultra-rapid 800-volt architecture enabling 10-80% charging in just 18 minutes, the Taycan Turbo S bridges pure Porsche sports car emotion with tomorrow's sustainable grand touring.",
      safetyFeatures: ["Night Vision Assist with thermal infrared imaging", "Porsche Active Ride Suspension with dynamic roll cancellation", "Active Lane Keeping with Congestion Assist", "ParkAssist with 3D Surround View & Remote Park", "Multi-stage Regenerative Braking (up to 400 kW)"],
      techFeatures: ["Curved 16.8-inch driver digital cockpit", "Passenger infotainment display with privacy filter", "Porsche Electric Sport Sound synthesizer", "Intelligent Range Manager with battery pre-heating navigation"],
      financeEstimate: { emi: "₹ 2,82,000 / month*", tenure: "60 Months", downPayment: "₹ 50,00,000*" }
    },
    {
      id: "cayenne-turbo-gt",
      name: "Cayenne Turbo GT",
      headline: "The Supercar of Luxury SUVs.",
      category: "SUVs",
      badge: "Fastest SUV on the Ring",
      priceDemo: "₹ 2.70 Cr*",
      priceNum: 27000000,
      fuelType: "Petrol",
      transmission: "8-Speed Tiptronic S",
      acceleration: "3.3s (0-100 km/h)",
      topSpeed: "305 km/h",
      power: "659 PS / 485 kW",
      torque: "850 Nm",
      efficiency: "7.1 km/l (WLTP Combined)",
      engine: "4.0L Bi-Turbo V8",
      drivetrain: "All-Wheel Drive (AWD) with Water-Cooled Transfer Case",
      heroImage: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1530906358829-e84b2769270f?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=1200&q=85"
      ],
      exteriorImages: [
        "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80"
      ],
      interiorImages: [
        "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1534093607318-f025413f49cb?auto=format&fit=crop&w=900&q=80"
      ],
      colors: [
        { name: "Crayon / Chalk", hex: "#CACCCB", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=85" },
        { name: "Jet Black Metallic", hex: "#151619", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85" },
        { name: "Carmine Red", hex: "#A81E2B", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85" }
      ],
      description: "A record-setting coupe SUV armed with a titanium sport exhaust, 22-inch GT Design wheels in Neodyme, carbon ceramic brakes as standard, and a 17mm lower bespoke air suspension.",
      safetyFeatures: ["Porsche Dynamic Chassis Control (PDCC)", "Rear-Axle Steering with calibrated GT ratio", "High-performance Carbon Ceramic brakes (440mm front)", "Matrix LED with Adaptive High Beam Assist"],
      techFeatures: ["Alcantara sport seats with Turbo GT perforations", "Central Titanium twin tailpipe system", "Sport Chrono with Mode Switch on steering", "HD Matrix LED with 32,000 individually controllable pixels"],
      financeEstimate: { emi: "₹ 3,02,000 / month*", tenure: "60 Months", downPayment: "₹ 54,00,000*" }
    },
    {
      id: "panamera-turbo-e-hybrid",
      name: "Panamera Turbo E-Hybrid",
      headline: "Executive Elegance Meets 680 Horsepower.",
      category: "Sedans",
      badge: "Luxury High-Performance Saloon",
      priceDemo: "₹ 2.38 Cr*",
      priceNum: 23800000,
      fuelType: "Hybrid",
      transmission: "8-Speed Porsche Doppelkupplung (PDK)",
      acceleration: "3.2s (0-100 km/h)",
      topSpeed: "315 km/h",
      power: "680 PS / 500 kW",
      torque: "930 Nm",
      efficiency: "91 km Pure Electric Range (WLTP)",
      engine: "4.0L Twin-Turbo V8 + High-Output E-Motor",
      drivetrain: "Porsche Traction Management (PTM) AWD",
      heroImage: "https://images.unsplash.com/photo-1555353540-64580b51c258?auto=format&fit=crop&w=1600&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1555353540-64580b51c258?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=85"
      ],
      exteriorImages: [
        "https://images.unsplash.com/photo-1555353540-64580b51c258?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=900&q=80"
      ],
      interiorImages: [
        "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=900&q=80"
      ],
      colors: [
        { name: "Turbonite Accent Grey", hex: "#5C6068", image: "https://images.unsplash.com/photo-1555353540-64580b51c258?auto=format&fit=crop&w=1200&q=85" },
        { name: "Night Blue Metallic", hex: "#16233B", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85" },
        { name: "Carrara White", hex: "#F4F4F2", image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=1200&q=85" }
      ],
      description: "The Panamera combines limousine comfort with devastating circuit velocity. Featuring Porsche Active Ride suspension which counteracts body lean and actively pushes into corners like a motorcyclist.",
      safetyFeatures: ["Porsche InnoDrive with predictive cruise control", "Active Parking Support with obstacle detection", "Head-Up Display with augmented reality markers", "360-degree cross-traffic alert system"],
      techFeatures: ["Turbonite bespoke crest and badges", "Seamless passenger infotainment touch display", "Rear seat executive entertainment package with dual 10.1\" tablets", "Four-zone automatic climate with PM2.5 ionization filter"],
      financeEstimate: { emi: "₹ 2,66,000 / month*", tenure: "60 Months", downPayment: "₹ 47,60,000*" }
    },
    {
      id: "718-cayman-gt4-rs",
      name: "718 Cayman GT4 RS",
      headline: "Mid-Engine Precision. Intoxicating Air Intake Sound.",
      category: "Sports Cars",
      badge: "Pure Mid-Engine Purist",
      priceDemo: "₹ 2.54 Cr*",
      priceNum: 25400000,
      fuelType: "Petrol",
      transmission: "7-Speed Dual-Clutch (PDK)",
      acceleration: "3.4s (0-100 km/h)",
      topSpeed: "315 km/h",
      power: "500 PS / 368 kW",
      torque: "450 Nm @ 6,750 rpm",
      efficiency: "7.6 km/l (WLTP Combined)",
      engine: "4.0L Naturally Aspirated Boxer 6 (9,000 RPM redline)",
      drivetrain: "Mid-Engine Rear-Wheel Drive (RWD)",
      heroImage: "https://images.unsplash.com/photo-1621112904887-419379ce6824?auto=format&fit=crop&w=1600&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1621112904887-419379ce6824?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1530906358829-e84b2769270f?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1503736334956-4c8f8e929468?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1200&q=85"
      ],
      exteriorImages: [
        "https://images.unsplash.com/photo-1621112904887-419379ce6824?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1503736334956-4c8f8e929468?auto=format&fit=crop&w=900&q=80"
      ],
      interiorImages: [
        "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1534093607318-f025413f49cb?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80"
      ],
      colors: [
        { name: "Shark Blue", hex: "#0E56A8", image: "https://images.unsplash.com/photo-1621112904887-419379ce6824?auto=format&fit=crop&w=1200&q=85" },
        { name: "Guards Red", hex: "#D62835", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85" },
        { name: "GT Silver Metallic", hex: "#BFC3C8", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85" }
      ],
      description: "Air intakes placed right behind driver and passenger ears channel air straight into the 9,000 rpm 4.0-litre flat-six, creating an acoustic crescendo matched by razor-sharp mid-engine dynamics.",
      safetyFeatures: ["Weissach package lightweight roll cage", "High-performance PCCB carbon discs", "Fixed Swan-Neck Rear Wing delivering 25% more downforce", "Tire Pressure Monitoring with track temperature readouts"],
      techFeatures: ["Carbon fiber front hood, front fenders, and air intake pods", "Short-ratio 7-speed PDK transmission", "Chronometer package with lap trigger preparation", "Race-Tex interior with contrasting stitching"],
      financeEstimate: { emi: "₹ 2,84,000 / month*", tenure: "60 Months", downPayment: "₹ 50,80,000*" }
    },
    {
      id: "macan-electric-turbo",
      name: "Macan Turbo EV",
      headline: "The Iconic Compact SUV. Now Fully Electrified.",
      category: "Electric Vehicles",
      badge: "Next-Gen Compact SUV",
      priceDemo: "₹ 1.65 Cr*",
      priceNum: 16500000,
      fuelType: "Electric",
      transmission: "Single-Speed Direct Drive (Front & Rear)",
      acceleration: "3.3s (0-100 km/h with Launch Control)",
      topSpeed: "260 km/h",
      power: "639 PS / 470 kW",
      torque: "1,130 Nm",
      efficiency: "591 km WLTP Combined Range",
      engine: "Dual Electric Motors (Premium Platform Electric - PPE)",
      drivetrain: "Porsche Traction Management (ePTM) AWD",
      heroImage: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1600&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=85"
      ],
      exteriorImages: [
        "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=900&q=80"
      ],
      interiorImages: [
        "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=900&q=80"
      ],
      colors: [
        { name: "Provence Lilac", hex: "#8A8AA5", image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=85" },
        { name: "Papaya Metallic", hex: "#C7582B", image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1200&q=85" },
        { name: "Obsidian Black", hex: "#101114", image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=85" }
      ],
      description: "Built on the cutting-edge PPE platform, the new all-electric Macan Turbo delivers 1,130 Nm torque, 270 kW ultra-fast charging, and rear-axle steering in an agile SUV footprint.",
      safetyFeatures: ["Augmented Reality Head-Up Display (projects 87\" virtual image)", "Rear-Axle Steering (up to 5 degrees)", "Porsche Active Suspension Management (PASM) with 2-valve tech", "Lane Change Assist and Surround View 3D"],
      techFeatures: ["100 kWh lithium-ion battery with 800V bank charging", "Android Automotive OS with third-party app store", "Ambient communication light band with greeting animation", "Matrix LED headlights with 4-point daytime running lights"],
      financeEstimate: { emi: "₹ 1,85,000 / month*", tenure: "60 Months", downPayment: "₹ 33,000,000*" }
    },
    {
      id: "911-dakar",
      name: "911 Dakar",
      headline: "Rally Legacy. Desert Domination.",
      category: "Sports Cars",
      badge: "Limited All-Terrain Edition",
      priceDemo: "₹ 3.70 Cr*",
      priceNum: 37000000,
      fuelType: "Petrol",
      transmission: "8-Speed Porsche Doppelkupplung (PDK)",
      acceleration: "3.4s (0-100 km/h on sand/asphalt)",
      topSpeed: "240 km/h (All-Terrain Tires)",
      power: "480 PS / 353 kW",
      torque: "570 Nm",
      efficiency: "9.5 km/l (WLTP)",
      engine: "3.0L Twin-Turbo Flat-Six",
      drivetrain: "All-Wheel Drive with Rallye Launch Control",
      heroImage: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1530906358829-e84b2769270f?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1200&q=85"
      ],
      exteriorImages: [
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80"
      ],
      interiorImages: [
        "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1534093607318-f025413f49cb?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80"
      ],
      colors: [
        { name: "Roughroads Rally Heritage Livery", hex: "#223C78", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85" },
        { name: "Shade Green Metallic", hex: "#4D5E53", image: "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=1200&q=85" },
        { name: "White & Gentian Blue", hex: "#ECEEF0", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85" }
      ],
      description: "Celebrating Porsche's historic victory at the 1984 Paris-Dakar Rally, the 911 Dakar has 50mm higher ground clearance, a hydraulic lift system for another 30mm, and Pirelli Scorpion All Terrain Plus tires.",
      safetyFeatures: ["Underbody stainless steel rock protection panels", "CFRP lightweight fixed rear spoiler", "Red forged aluminum towing lugs front and rear", "Dynamic engine mounts from 911 GT3"],
      techFeatures: ["Rallye Mode with rear-biased torque split for loose gravel", "Roof basket preparation with integrated auxiliary LED spotlights", "Race-Tex interior with Shade Green decorative stitching", "Individually numbered dashboard plaque (1 of 2,500 units)"],
      financeEstimate: { emi: "₹ 4,12,000 / month*", tenure: "60 Months", downPayment: "₹ 74,00,000*" }
    },
    {
      id: "911-carrera-gts-t-hybrid",
      name: "911 Carrera GTS T-Hybrid",
      headline: "The Supercharged Flat-Six with Electric Turbocharger.",
      category: "Sports Cars",
      badge: "Performance Hybrid Innovation",
      priceDemo: "₹ 2.75 Cr*",
      priceNum: 27500000,
      fuelType: "Hybrid",
      transmission: "8-Speed PDK with Integrated Electric Motor",
      acceleration: "3.0s (0-100 km/h)",
      topSpeed: "312 km/h",
      power: "541 PS / 398 kW System Output",
      torque: "610 Nm",
      efficiency: "9.2 km/l (WLTP Combined)",
      engine: "3.6L Boxer 6 with Electric Exhaust Gas Turbocharger",
      drivetrain: "Rear-Wheel Drive (RWD) with PASM Sport Suspension",
      heroImage: "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=1600&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1530906358829-e84b2769270f?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1200&q=85"
      ],
      exteriorImages: [
        "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80"
      ],
      interiorImages: [
        "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80"
      ],
      colors: [
        { name: "Carmine Red", hex: "#A81E2B", image: "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=1200&q=85" },
        { name: "Agate Grey", hex: "#4C5055", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85" },
        { name: "Lugano Blue", hex: "#1D3B63", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85" }
      ],
      description: "The groundbreaking T-Hybrid powertrain features an electric motor housed directly in the PDK and an electric exhaust-gas turbocharger, delivering zero turbo-lag and thunderous immediate throttle response.",
      safetyFeatures: ["Standard rear-axle steering", "Porsche Dynamic Chassis Control (PDCC) electro-hydraulic anti-roll", "High-performance steel brakes with red brake calipers (408mm)", "Matrix LED headlights with animated welcoming sequence"],
      techFeatures: ["12.6-inch fully digital instrument cluster with classic 5-gauge layout", "Engine start button replaces the traditional ignition key switch", "Center console inductive wireless mobile charging with cooling", "Active vertical cooling flaps in the front bumper"],
      financeEstimate: { emi: "₹ 3,08,000 / month*", tenure: "60 Months", downPayment: "₹ 55,00,000*" }
    },
    {
      id: "panamera-gts-sport-turismo",
      name: "Panamera GTS Shooting Brake",
      headline: "The Unconventional Performance Hatchback / Estate.",
      category: "Hatchbacks",
      badge: "Versatile Grand Tourer",
      priceDemo: "₹ 2.15 Cr*",
      priceNum: 21500000,
      fuelType: "Petrol",
      transmission: "8-Speed Porsche Doppelkupplung (PDK)",
      acceleration: "3.8s (0-100 km/h with Sport Chrono)",
      topSpeed: "300 km/h",
      power: "500 PS / 368 kW",
      torque: "660 Nm",
      efficiency: "8.9 km/l (WLTP Combined)",
      engine: "4.0L Bi-Turbo V8",
      drivetrain: "All-Wheel Drive (AWD)",
      heroImage: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1555353540-64580b51c258?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1534093607318-f025413f49cb?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=85"
      ],
      exteriorImages: [
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1555353540-64580b51c258?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=900&q=80"
      ],
      interiorImages: [
        "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1534093607318-f025413f49cb?auto=format&fit=crop&w=900&q=80"
      ],
      colors: [
        { name: "Jet Black Metallic", hex: "#101114", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85" },
        { name: "Chalk", hex: "#CACCCB", image: "https://images.unsplash.com/photo-1555353540-64580b51c258?auto=format&fit=crop&w=1200&q=85" },
        { name: "Carmine Red", hex: "#A81E2B", image: "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=1200&q=85" }
      ],
      description: "Marrying five-door shooting brake practicality with raw V8 emotion, the GTS delivers a cavernous luggage bay alongside track-tuned air suspension and a thrilling sports exhaust soundtrack.",
      safetyFeatures: ["Adaptive 3-stage roof spoiler generating up to 50kg downforce", "Active Lane Keeping with Road Edge Detection", "Sport Chrono with Launch Control", "Porsche Torque Vectoring Plus (PTV+)"],
      techFeatures: ["Alcantara sport seats with GTS embroidery", "Burmester® 3D High-End Surround Sound (1,455 Watts)", "Panoramic two-piece glass sliding sunroof", "Hands-free automatic power tailgate opening"],
      financeEstimate: { emi: "₹ 2,41,000 / month*", tenure: "60 Months", downPayment: "₹ 43,00,000*" }
    },
    {
      id: "taycan-cross-turismo",
      name: "Taycan 4S Cross Turismo",
      headline: "All-Electric Adventurer. Zero Compromises.",
      category: "Luxury Cars",
      badge: "Electric Off-Road Wagon",
      priceDemo: "₹ 1.95 Cr*",
      priceNum: 19500000,
      fuelType: "Electric",
      transmission: "2-Speed Transmission on Rear Axle",
      acceleration: "4.1s (0-100 km/h)",
      topSpeed: "240 km/h",
      power: "517 PS / 380 kW (Overboost)",
      torque: "650 Nm",
      efficiency: "588 km Range (WLTP City)",
      engine: "Dual Electric Motors with Performance Battery Plus (105 kWh)",
      drivetrain: "All-Wheel Drive (AWD) with Gravel Mode",
      heroImage: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=85"
      ],
      exteriorImages: [
        "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=900&q=80"
      ],
      interiorImages: [
        "https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=900&q=80"
      ],
      colors: [
        { name: "Coffee Beige Metallic", hex: "#9E8E81", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85" },
        { name: "Volcano Grey", hex: "#35383D", image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85" },
        { name: "White", hex: "#F4F4F2", image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=85" }
      ],
      description: "Featuring rugged wheel arch moldings, specialized front and rear lower valances, 30mm extra ground clearance with the Off-Road Design package, and specialized Gravel Mode for demanding terrain.",
      safetyFeatures: ["Adaptive Air Suspension with Smart Lift GPS memory", "Integrated Off-Road Design cladding", "Porsche Electric Sport Sound with bespoke timbre", "Lane Departure Warning and Blind Spot Monitor"],
      techFeatures: ["Standard 22 kW onboard AC charger", "Plug & Charge seamless public station billing", "Compass display on dashboard with pitch/roll inclinometer", "Bespoke rear bicycle rack preparation"],
      financeEstimate: { emi: "₹ 2,18,000 / month*", tenure: "60 Months", downPayment: "₹ 39,00,000*" }
    }
  ],

  showrooms: [
    {
      id: "mumbai-flagship",
      name: "Porsche Centre Mumbai Flagship",
      city: "Mumbai",
      address: "Atelier G-04, Ground Floor, Maker Maxity, Bandra Kurla Complex (BKC), Mumbai 400051",
      phone: "+91 22 6987 9111",
      email: "contact@porsche-mumbai.in",
      hours: "Mon – Sat: 10:00 AM – 8:00 PM | Sun: 11:00 AM – 6:00 PM",
      features: ["VIP Fitting Lounge", "High-Speed 350kW DC Chargers", "Heritage Display Gallery", "Motorsport Simulator Studio"]
    },
    {
      id: "delhi-atelier",
      name: "Porsche Centre Delhi Atelier",
      city: "New Delhi",
      address: "Worldmark 3, Hospitality District, Indira Gandhi International Airport, Aerocity, New Delhi 110037",
      phone: "+91 11 4872 9111",
      email: "contact@porsche-delhi.in",
      hours: "Mon – Sat: 10:00 AM – 8:30 PM | Sun: 11:00 AM – 6:30 PM",
      features: ["Exclusive Delivery Studio", "Tequipment Boutique", "Custom CXX Paint Sample Wall", "Valet Concierge"]
    },
    {
      id: "bengaluru-experience",
      name: "Porsche Centre Bengaluru",
      city: "Bengaluru",
      address: "Level 1, The Collection at UB City, 24 Vittal Mallya Road, Bengaluru 560001",
      phone: "+91 80 4355 9111",
      email: "contact@porsche-bengaluru.in",
      hours: "Mon – Sat: 10:00 AM – 8:00 PM | Sun: 11:00 AM – 6:00 PM",
      features: ["Certified Classic Partner", "Track Day Briefing Room", "Electric Vehicle Fast Hub", "Espresso Bar"]
    },
    {
      id: "hyderabad-center",
      name: "Porsche Centre Hyderabad",
      city: "Hyderabad",
      address: "Road No. 36, Jubilee Hills, Near Metro Station, Hyderabad 500033",
      phone: "+91 40 6822 9111",
      email: "contact@porsche-hyderabad.in",
      hours: "Mon – Sat: 10:00 AM – 8:00 PM | Sun: 11:00 AM – 5:30 PM",
      features: ["State-of-the-art Service Workshop", "Private Configuration Suite", "Dynamic Test Route Access"]
    }
  ],

  offers: [
    {
      id: "offer-privilege-2026",
      title: "The 2026 Sovereign Privilege",
      subtitle: "Taycan & Panamera Hybrid Lineup",
      badge: "Exclusive Privileges",
      interestRate: "6.99% Demonstrative APR*",
      benefits: [
        "Complimentary 3-Year Porsche Scheduled Maintenance Package",
        "Complimentary Home High-Power 22 kW Wallbox & Installation",
        "Porsche Track Experience Day at Buddh International Circuit",
        "Preferred Trade-In Evaluation with ₹ 5,00,000* Exchange Privilege"
      ],
      validity: "Valid until 31 December 2026 (Demo Data)",
      image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "offer-gt-track-package",
      title: "Motorsport Heritage Celebration",
      subtitle: "718 Cayman GT4 RS & 911 GT3 RS Allocations",
      badge: "Track Ready",
      interestRate: "Bespoke Financing Tailored via Porsche Financial Services",
      benefits: [
        "Bespoke Porsche Design Chronograph 1 Custom Timepiece Included",
        "Exclusive Invitation to the Le Mans 24H VIP Paddock Club",
        "Paint-to-Sample (PTS) Consultation Waiver",
        "Complimentary Full Body XPEL Ultimate Plus Paint Protection Film"
      ],
      validity: "Strictly by VIP Allocation – Demo Data",
      image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "offer-suv-grand-tour",
      title: "Grand Tourer Advantage",
      subtitle: "Cayenne Turbo GT & Macan EV",
      badge: "Seasonal Advantage",
      interestRate: "Up to 80% On-Road Funding with 0% Processing Fee*",
      benefits: [
        "2-Year Extended Comprehensive Factory Warranty (Total 4 Years)",
        "Complimentary Genuine Porsche Tequipment Roof Carrier & Rails",
        "Assured Buyback Guarantee up to 65% after 36 months",
        "Zero Pre-payment Penalty after 12 months"
      ],
      validity: "Valid through Q4 2026 (Demo Data)",
      image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80"
    }
  ],

  testimonials: [
    {
      name: "Vikramaditya Singhania",
      designation: "Managing Director, Singhania Industrial Holdings",
      model: "Porsche 911 GT3 RS",
      city: "Mumbai",
      quote: "The handover ceremony at the BKC Atelier was unmatched. Taking delivery of my GT3 RS with the Weissach Package was executed with clockwork German precision.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      rating: 5
    },
    {
      name: "Ananya Deshmukh",
      designation: "Founder & CEO, Horizon CleanTech Ventures",
      model: "Porsche Taycan Turbo S",
      city: "Bengaluru",
      quote: "Daily commuting on Outer Ring Road followed by Sunday sprints to Nandi Hills: the Taycan's launch control is an intoxicating physical experience that redefines what a saloon can do.",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      rating: 5
    },
    {
      name: "Kabir Malhotra",
      designation: "Architectural Principal, Studio Arch-Design",
      model: "Porsche Cayenne Turbo GT",
      city: "New Delhi",
      quote: "The twin titanium exhaust note sounds like thunder. It combines racetrack agility with the composure needed to glide over Indian highway transitions without missing a beat.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      rating: 5
    }
  ]
};

// ==========================================
// LOCAL STORAGE & STATE MANAGEMENT HELPERS
// ==========================================

const PorscheState = {
  // Theme management: 'dark' | 'light'
  getTheme: () => localStorage.getItem("porsche_theme") || "dark",
  setTheme: (theme) => {
    localStorage.setItem("porsche_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  },

  // Direction management: 'rtl' | 'ltr' (Default: 'rtl')
  getDir: () => localStorage.getItem("porsche_dir") || "rtl",
  setDir: (dir) => {
    localStorage.setItem("porsche_dir", dir);
    document.documentElement.setAttribute("dir", dir);
    window.dispatchEvent(new CustomEvent("porsche:dir-updated", { detail: dir }));
  },

  // Favourites (saved vehicles)
  getFavourites: () => {
    const raw = localStorage.getItem("porsche_favourites");
    return raw ? JSON.parse(raw) : ["911-gt3-rs", "taycan-turbo-s"];
  },
  toggleFavourite: (id) => {
    let favs = PorscheState.getFavourites();
    if (favs.includes(id)) {
      favs = favs.filter(item => item !== id);
    } else {
      favs.push(id);
    }
    localStorage.setItem("porsche_favourites", JSON.stringify(favs));
    window.dispatchEvent(new CustomEvent("porsche:favourites-updated", { detail: favs }));
    return favs.includes(id);
  },
  isFavourite: (id) => PorscheState.getFavourites().includes(id),

  // Test drive bookings
  getBookings: () => {
    const raw = localStorage.getItem("porsche_bookings");
    if (!raw) {
      const initialBookings = [
        {
          id: "TD-2026-9118",
          vehicleId: "911-gt3-rs",
          vehicleName: "Porsche 911 GT3 RS",
          showroom: "Porsche Centre Mumbai Flagship (BKC)",
          date: "2026-11-28",
          time: "11:30 AM",
          status: "Confirmed",
          customerName: "Demonstration VIP User",
          customerPhone: "+91 98200 91100",
          customerEmail: "vip.customer@porsche-club.in",
          createdAt: "2026-11-15T10:30:00Z"
        },
        {
          id: "TD-2026-4421",
          vehicleId: "taycan-turbo-s",
          vehicleName: "Porsche Taycan Turbo S",
          showroom: "Porsche Centre Delhi Atelier (Aerocity)",
          date: "2026-12-05",
          time: "03:00 PM",
          status: "Under Review",
          customerName: "Demonstration VIP User",
          customerPhone: "+91 98200 91100",
          customerEmail: "vip.customer@porsche-club.in",
          createdAt: "2026-11-16T15:20:00Z"
        }
      ];
      localStorage.setItem("porsche_bookings", JSON.stringify(initialBookings));
      return initialBookings;
    }
    return JSON.parse(raw);
  },
  addBooking: (booking) => {
    const list = PorscheState.getBookings();
    list.unshift(booking);
    localStorage.setItem("porsche_bookings", JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("porsche:bookings-updated", { detail: list }));
    return list;
  },
  cancelBooking: (bookingId) => {
    let list = PorscheState.getBookings();
    list = list.map(b => b.id === bookingId ? { ...b, status: "Cancelled" } : b);
    localStorage.setItem("porsche_bookings", JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("porsche:bookings-updated", { detail: list }));
    return list;
  },
  rescheduleBooking: (bookingId, newDate, newTime) => {
    let list = PorscheState.getBookings();
    list = list.map(b => b.id === bookingId ? { ...b, date: newDate, time: newTime, status: "Rescheduled" } : b);
    localStorage.setItem("porsche_bookings", JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("porsche:bookings-updated", { detail: list }));
    return list;
  },

  // Customer enquiries
  getEnquiries: () => {
    const raw = localStorage.getItem("porsche_enquiries");
    if (!raw) {
      const initial = [
        {
          id: "ENQ-2026-104",
          type: "Allocation & Bespoke CXX Options",
          vehicle: "911 GT3 RS (Weissach Package)",
          showroom: "Mumbai Flagship (BKC)",
          date: "14 Nov 2026",
          status: "Advisor Assigned",
          advisor: "Siddharth Rao (Head of Special Projects)"
        },
        {
          id: "ENQ-2026-088",
          type: "Home High-Power Wallbox Installation Survey",
          vehicle: "Taycan Turbo S",
          showroom: "Delhi Atelier (Aerocity)",
          date: "10 Nov 2026",
          status: "Survey Completed",
          advisor: "Tarun Chawla (E-Performance Lead)"
        }
      ];
      localStorage.setItem("porsche_enquiries", JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  },
  addEnquiry: (enquiry) => {
    const list = PorscheState.getEnquiries();
    list.unshift(enquiry);
    localStorage.setItem("porsche_enquiries", JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("porsche:enquiries-updated", { detail: list }));
    return list;
  },

  // Comparison drawer (max 3 models)
  getComparison: () => {
    const raw = localStorage.getItem("porsche_comparison");
    return raw ? JSON.parse(raw) : ["911-gt3-rs", "taycan-turbo-s"];
  },
  toggleComparison: (id) => {
    let list = PorscheState.getComparison();
    if (list.includes(id)) {
      list = list.filter(item => item !== id);
    } else {
      if (list.length >= 3) {
        list.shift(); // keep max 3
      }
      list.push(id);
    }
    localStorage.setItem("porsche_comparison", JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("porsche:comparison-updated", { detail: list }));
    return list;
  },

  // User auth state
  getUser: () => {
    const raw = localStorage.getItem("porsche_user");
    if (!raw) {
      const demoUser = {
        name: "Arjun Singhania",
        email: "arjun.singhania@porsche-club.in",
        phone: "+91 98200 91100",
        membershipTier: "Porsche Club VIP Member #IN-911",
        since: "2023",
        city: "Mumbai, India",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
      };
      localStorage.setItem("porsche_user", JSON.stringify(demoUser));
      return demoUser;
    }
    return JSON.parse(raw);
  },
  setUser: (user) => {
    localStorage.setItem("porsche_user", JSON.stringify(user));
    window.dispatchEvent(new CustomEvent("porsche:user-updated", { detail: user }));
  },
  logout: () => {
    localStorage.removeItem("porsche_user");
    window.location.href = "index.html";
  }
};

// Initialize theme and direction immediately to prevent flash of unstyled content
(function initDocumentSetup() {
  const currentTheme = PorscheState.getTheme();
  let currentDir = localStorage.getItem("porsche_dir");
  if (!currentDir) {
    currentDir = "rtl";
    localStorage.setItem("porsche_dir", "rtl");
  }
  document.documentElement.setAttribute("data-theme", currentTheme);
  document.documentElement.setAttribute("dir", currentDir);
})();
