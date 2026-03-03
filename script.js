<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RE-PLASTIC THE FUTURE</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<!-- Language Selection -->
<div class="page" id="languagePage">
    <h1>Select Language</h1>
    <button onclick="setLanguage('en')">English</button>
    <button onclick="setLanguage('te')">Telugu</button>
    <button onclick="setLanguage('hi')">Hindi</button>
</div>
<!-- Login -->
<div class="page" id="loginPage">
    <h1>Login</h1>
    <input type="text" id="email" placeholder="Email/Phone">
    <input type="password" id="password" placeholder="Password/OTP">
    <div class="btn-row">
        <button onclick="goTo('homePage')">login</button>
    </div>
</div>

<!-- Home -->
<div class="page" id="homePage">
    <h1>RE-PLASTIC THE FUTURE</h1>
    <p>Welcome to a journey where we explore plastic production, consumption, plastic recovery, wastage, raw materials, recycling process, reuse, problem solving box and solutions and Welcome to the age where plastic finds purpose.</p>
  <p>"The future isn't plastic-it's what we do with plastic that shapes tomorrow."</p>
  <p>"Let's recycle,rethink, and re-plastic the world for generations to come."</p>
  <h4>Join us in reshaping the future, responsibly and creatively.</h4>
    <div class="btn-row">
        <button onclick="goTo('iconsPage')">Start</button>
  </div>
</div>


<!-- Icons Page -->
<div class="page" id="iconsPage">
    <h2>Choose a Section</h2>
    <div class="icons-grid">
        <button onclick="goTo('productionPage')">🏭 Production</button>
        <button onclick="goTo('consumptionPage')">🍽️ Consumption</button>
        <button onclick="goTo('recoveryPage')">♻️ Plastic Recovery</button>
        <button onclick="goTo('wastagePage')">🗑️ Wastage</button>
        <button onclick="goTo('materialsPage')">⚙️ Raw Materials</button>
        <button onclick="goTo('processPage')">🔄 Recycling Process</button>
        <button onclick="goTo('reusePage')">♻️ Reuse</button>
        <button onclick="goTo('gamePage')">🎮 Recycling Game</button>
        <button onclick="goTo('problemPage')">📝 Problem Solving Box</button>
    </div>
    <div class="btn-row">
    </div>
</div>

<!-- Production Page -->
<div class="page" id="productionPage">
    <h2>Production</h2>
  <div class="h-left">
    <h3>🌍 Introduction to Plastic Production</h3>
    <p>Plastic production starts from fossil fuels, refined into hydrocarbons like ethylene and propylene, polymerized into plastics like polyethylene. Pellets are molded into bottles, toys, furniture, etc. Production contributes to emissions; sustainable alternatives like bio-based plastics are needed.</p>
     <p>Plastic production is one of the most significant industrial processes of the modern world. Plastics have revolutionized industries, lifestyles, and economies because of their lightweight, durability, flexibility, and affordability. From packaging materials to automotive components, electronics, healthcare, and household goods, plastic plays an integral role.

Plastic production involves converting natural resources, primarily fossil fuels like crude oil, natural gas, and coal, into synthetic polymers that can be molded into various shapes and products. The process of plastic production is complex and includes multiple stages such as extraction of raw materials, polymerization, compounding, molding, and finishing.
  </p>
   <h3>Understanding Plastics: What Are They Made Of?</h3>
  <p>Plastics are synthetic materials made from long chains of molecules called polymers. These polymers are made up of repeating units known as monomers. Depending on the type of monomer used, the physical properties of plastic can vary greatly.
  </p>
  <h3>🔥 Raw Materials for Plastic Production:</h3>
    <li>1. Crude Oil</li>
    <li>2. Natural gas</li>
    <li>3. Coal</li>
    <li>4. Biomass(for bioplastics)
  <h3>🌟 Key Components:</h3>
    <li>Monomers – Small molecules like ethylene, propylene, styrene, vinyl chloride, etc.</li>
    <li>Polymers – Chains of monomers (e.g., polyethylene, polypropylene, polystyrene).</li>
    <li>Additives – Chemicals added to enhance properties like color, flexibility, UV resistance, flame retardance.
    </li>
  <h3>🏭 Stages of Plastic Production:</h3>
  <h4>1️. Extraction of Raw Materials</h4>
  <p>The process starts with the extraction of fossil fuels—mainly crude oil and natural gas. These resources are refined to produce hydrocarbon feedstocks such as naphtha, ethane, propane, and butane.
  </p>
    <li>Naphtha: A liquid hydrocarbon mixture derived from crude oil, essential for producing many plastics.
    </li>
    <li>Natural Gas Liquids (NGL): Includes ethane, propane, and butane, commonly used in North America.
    </li>
  <h4>2. Cracking Process</h4>
    <li>The hydrocarbons are subjected to "steam cracking"—a process where hydrocarbon molecules are broken down into smaller molecules at high temperatures (around 850°C) in the presence of steam.</li>
    <li>Outputs: Ethylene, Propylene, Butadiene, Benzene, Toluene, and Xylenes. These are the essential building blocks (monomers) for plastic production.</li>
  
  <h4>3. Polymerization and Polycondensation</h4>
  <h5>The monomers undergo chemical reactions to form polymers:</h5>
    <li>Polymerization: Combining monomers into long-chain polymers.
    </li>
    <li>Addition Polymerization: Used for plastics like polyethylene and polypropylene.
    </li>
    <li>Condensation Polymerization: Produces polyesters, nylons, etc.
    </li>
  <h4>4. Compounding</h4>
      <p>In this stage, polymers are mixed with additives to modify their properties:</p>
        <li>Colorants</li>
        <li> Stabilizers</li>
        <li> Flame retardants</li>
        <li> Plasticizers (for flexibility)</li>
        <li>Fillers (to improve strength)</li>
        </li>
      <p>The mixture is then melted and pelletized into small beads or granules for ease of transport and manufacturing.
    </p>
    <h4>5. Molding and Shaping</h4>
    <p>The plastic pellets are heated and shaped into final products using several methods.
    </p>
      <li>Injection Molding: For products like bottle caps, toys, automotive parts.</li>
      <li>Extrusion: Producing pipes, sheets, and films.</li>
      <li>Blow Molding: Making bottles and containers.</li>
      <li>Rotational Molding: For large hollow items like tanks and bins.</li>
      <li>Thermoforming: Creating trays, cups, and packaging materials.</li>
<h4>6. Finishing</h4>
    <p>The final stage involves quality checking, trimming, assembly, surface treatment, and packaging for distribution.</p>
    <h3>🔬 Types of Plastics Produced</h3>
    <p>Plastics are broadly categorized into two groups:</p>
    <h4>🧱 Thermoplastics (Can be melted and reshaped repeatedly)</h4>
    <h5>Polyethylene (PE)</h5>
      <li>HDPE (High-Density Polyethylene): Pipes, bottles, containers.</li>
      <li>LDPE (Low-Density Polyethylene): Bags, films, packaging.</li>

      <li>Polypropylene (PP): Food containers, furniture, medical syringes.</li>
      <li>Polyvinyl Chloride (PVC): Pipes, window frames, flooring.</li>
      <li>Polystyrene (PS): Disposable cutlery, cups, insulation.</li>
      <li>Polyethylene Terephthalate (PET): Beverage bottles, textiles.</li>
  
    <h4>🪵 Thermosetting Plastics (Cannot be remelted after setting)</h4>
 
      <li>Epoxy Resins: Adhesives, coatings.</li>
      <li>Polyurethanes: Foams for furniture, insulation.</li>
      </li>Phenolic Resins: Electrical components, kitchenware.</li>
  
  <h4>📊 Global Plastic Production Statistics</h4>
  <li> In 2022, over 400 million metric tons of plastic were produced worldwide.</li>
  <li>The largest producers are China, followed by Europe, North America, and India.</li>
  <li>Packaging is the largest sector, consuming about 40% of total plastic production.</li>
 
  <h3>Industries Dependent on Plastic Production</h3>
  
    <li>Packaging: Bottles, wraps, films.</li>
    <li>Automotive: Interior parts, bumpers, dashboards.</li>
    <li>Electronics: Casings, connectors, insulation.</li>
    <li>Healthcare: Syringes, medical devices, packaging.</li>
    <li>Construction: Pipes, cables, insulation, panels.</li>
    <li>Textiles: Polyester fibers, nylon.</li>
  
  <h3>🌱 Environmental Impact of Plastic Production</h3>
  <h4>🌬️ Energy Consumption</h4>
  <p>
Plastic production is energy-intensive, consuming large quantities of electricity and heat, primarily sourced from fossil fuels.
</p>
  <h4>🌎 Greenhouse Gas Emissions</h4>

    <li>Significant contributor to global carbon emissions.</li>
    <li>Each ton of plastic produces between 1.7 to 3.5 tons of CO₂.</li>

  <h4>🏭 Waste Generation</h4>
  
    <li>Production waste from factories.</li>
     <li>Off-cuts, defective products, and process residues.</li>
  
  <h4>🌊 Microplastic Pollution</h4>
  <ul>
    <li>Some microplastics originate from plastic production as resin pellets (nurdles) accidentally spilled during transport or handling.
    </li>
    
      <h3>Advancements in Sustainable Plastic Pollution</h3>
      <h4>♻️ Bio-based Plastics</h4>
      
        <li>Made from renewable resources like corn, sugarcane, and algae.</li>
        <li>Examples: PLA (Polylactic Acid), PHA (Polyhydroxyalkanoates).</li>
     
      <h4>🔁 Chemical Recycling</h4>
     
        <li>Breaks plastics back into monomers for reuse.</li>
        <li>Reduces reliance on fossil fuels.</li>
     
    <h4>⚙️ Energy Efficiency</h4>
      
        <li>New manufacturing processes that consume less energy and emit fewer pollutants.</li>
     
    <h4>🌾 Green Feedstocks</h4>
      
        <li>Using CO₂ capture and plant-based hydrocarbons as input.</li>
     
   <h3>🧠 Challenges in Plastic Production</h3>
      
        <li>1. Environmental Regulations: Increasing restrictions on plastic waste and emissions.</li>
        <li>2. Resource Depletion: Dependence on finite fossil fuels.</li>
        <li>3. Recycling Barriers: Difficulty in recycling mixed or contaminated plastics.</li>
        <li>4. Public Pressure: Growing demand for eco-friendly alternatives.</li>
    
      <h3>🔮 Future of Plastic Production</h3>
      <h4>The plastic industry is shifting towards sustainability:</h4>
     
        <li>Circular Economy Models: Emphasizing reuse, recycling, and design for disassembly.</li>
        <li>Eco-friendly Materials: Development of compostable and biodegradable plastics.</li>
        <li>Digital Manufacturing: Using AI and IoT for smarter production lines.</li>
        <li>Green Chemistry: Safer, cleaner production processes.</li>
     

      <h3>💡 Conclusion</h3>
      <p>Plastic production is a marvel of modern science and industry, offering enormous benefits in terms of affordability, versatility, and durability. However, the same advantages have also led to overuse, waste generation, and environmental harm. The global community is now focused on balancing the benefits of plastics with sustainability.
      </p>
      <p>Industries are investing heavily in cleaner production methods, recycling technologies, and alternative materials. Governments are imposing stricter regulations, and consumers are becoming more conscious about their plastic usage. The future of plastic production will likely be driven by innovation in sustainable practices, ensuring that plastic remains an asset rather than a liability to our planet.</p>
    </div>
    <div class="btn-row">
        <button onclick="goTo('consumptionPage')">Next</button>
      <button onclick="goTo('iconsPage')">Previous</button>
    </div>
</div>

<!-- Consumption Page -->
<div class="page" id="consumptionPage">
    <h2>Consumption</h2>
  <div class="h-left">
  <h3>🌍 Introduction to Plastic Consumption</h3>
    <p>Plastic consumption has grown due to affordability. Single-use items like bags and bottles cause massive waste. These end in oceans, landfills, harming ecosystems. Solutions include reusable alternatives, public awareness, and stricter regulations.</p>
  <p>Plastic consumption has become an inseparable part of modern life. From the moment we wake up until we go to bed, plastics are present in almost everything we use — toothbrushes, water bottles, packaging, electronics, furniture, automobiles, and even clothing. The convenience, durability, flexibility, and affordability of plastics have led to a dramatic increase in their use worldwide.

However, while plastics provide numerous benefits, their excessive and often careless consumption has created one of the most significant environmental challenges of our time. Understanding the dynamics of plastic consumption helps to address the challenges and find solutions for a sustainable future.</p>
  <h3>🔍 What is Plastic Consumption?</h3>
  <p>Plastic consumption refers to the usage of plastic products by individuals, households, businesses, and industries. It encompasses everything from packaging materials to consumer goods, construction materials, electronics, and transportation components.

Plastic consumption isn't limited to end-users; it also involves businesses purchasing plastic-based materials for manufacturing, packaging, and delivering goods.</p>
  <h3>📊 Global Plastic Consumption Trends</h3>
  <p>Rapid Growth: Since the 1950s, global plastic consumption has skyrocketed from less than 2 million tons per year to more than 400 million tons annually as of 2022.</p>

<p>Per Capita Consumption: Developed countries consume significantly more plastics per person compared to developing nations. For instance:</p>
  <li>United States: ~120 kg per person per year.</li>
  <li>Europe: ~100 kg per person per year.</li>
  <li>India: ~11 kg per person per year (growing steadily).</li>
  <h3>🌍 Top Consuming Regions:</h3>
  <li> Asia (China, India, Japan)</li>
  <li> Europe</li>
  <li> North America</li>
  <li> Latin America</li>
  <li> Africa (growing rapidly)</li>
  
  <h3>🏠 Plastic Consumption in Daily Life</h3>
  <h4>🛍️ Packaging</h4>
  <li>Single-use plastics dominate this sector.</li>
  <li>Grocery bags, plastic wraps, food containers, beverage bottles, straws, and disposable cups.</li>
  <h4>🏗️ Construction</h4>
  <li>Pipes (PVC), insulation materials, flooring, window frames.</li>
  <li>Chosen for durability, moisture resistance, and lightweight properties.</li>
  <h4>🚗 Automotive</h4>
  <li>
    Bumpers, dashboards, seat belts, fuel tanks.</li>
  <li>Plastics reduce vehicle weight, enhancing fuel efficiency.</li>
  <h4>🛋️ Household Goods</h4>
  <li>Storage containers, furniture, toys, kitchenware, buckets.</li>
  <h4>🏥 Healthcare</h4>
  <li>Syringes, gloves, IV bags, disposable instruments, and packaging.</li>
  <h3>🏭 Industrial Plastic Consumption</h3>
  <p>Industries consume plastics for:</p>
  <li>Packaging goods for shipping.</li>
  <li>Manufacturing products.</li>
  <li>Construction projects.</li>
  <li>Automotive and aerospace applications.</li>
  <li>Electrical insulation and circuit protection.</li>
  <h3>🌍 Environmental Impact of Plastic Consumption</h3>
  <h4>🌬️ Waste Generation</h4>
  <li>Over 300 million tons of plastic waste generated yearly.</li>
<li>Only about 9% is recycled, 12% is incinerated, and **79% accumulates in landfills or nature.</li>
  <h4>🌊 Ocean Pollution</h4>
  <li>8 million tons of plastics enter oceans every year.</li>
  <li>Microplastics are found in seafood, salt, and drinking water.</li>
  <h4>🐢 Harm to Wildlife</h4>
  <li>Animals mistake plastic for food, leading to injury or death.</li>
  <li>Plastic entanglement affects turtles, birds, and marine mammals.</li>
  <h3>🌿 Emerging Trends in Sustainable Consumption</h3>
  <h4>♻️ Zero-Waste Lifestyle</h4>
  <li>Focuses on reducing waste generation entirely.</li>
  <h4>🌱 Bioplastics</h4>
  <li>Derived from renewable resources (corn, sugarcane).</li>
  <li>Some are compostable.</li>
  <h3>📚 Case Studies: Plastic Consumption Practices Worldwide</h3>

  <h4> Germany:</h4> 
  <li>High Recycling Rates</li>
  <li>Germany has one of the highest recycling rates (~56%).</li>
<li>Strict sorting and deposit-return systems.
  <h4> Sweden: </h4>
  <li>Waste-to-Energy Success</li>
  <li>Less than 1% of waste goes to landfills.</li>
  <li>Plastics not recycled are converted to energy.</li>
  <h4> India: </h4>
  <li>Rising Consumption and Action</li>
  <li>Plastic consumption is growing rapidly.</li>
  <li>Some states have banned single-use plastics.</li>
  <li>Innovative startups are developing alternatives like edible cutlery and biodegradable bags.</li>

  <h3>💡 Conclusion</h3>

<p>Plastic consumption has been a double-edged sword. While it has enabled progress in healthcare, transportation, packaging, and daily convenience, its uncontrolled growth has led to environmental degradation.

Reducing the environmental footprint of plastic starts with conscious consumption. Both individuals and industries have a vital role in adopting responsible behaviors, reducing reliance on single-use plastics, choosing sustainable alternatives, and supporting effective recycling systems.

By moving towards circular economies, embracing innovation, and promoting awareness, we can reshape the future of plastic consumption to be more sustainable, balanced, and harmonious with nature.</P>

</div>
    <div class="btn-row">
        <button onclick="goTo('recoveryPage')">Next</button>
        <button onclick="goTo('productionPage')">Previous</button>
    </div>
</div>

<!-- Plastic Recovery -->
<div class="page" id="recoveryPage">
    <h2>Plastic Recovery</h2>
  <div class="h-left">
    <p>Plastic recovery refers to the process of collecting, sorting, and processing plastic waste to reuse it, recycle it, or convert it into useful products, materials, or energy, instead of sending it to landfills or allowing it to pollute the environment.</p>
  <p>Plastic recovery means taking waste plastic and turning it into something useful again, either by:</p>
  <li>Making new plastic products,</li>
  </li>Converting it into fuel or energy</li>
<li>Or using it in construction and other industries.</li>
<h3>🌍 Purpose of Plastic Recovery:</h3>
<li>Reduce pollution: Keeps plastic out of oceans, rivers, and landfills.</li>
<li>Save resources: Cuts down the need for new raw materials like oil.</li>
<li>Protect wildlife: Prevents harm to animals caused by plastic waste.</li>
<li>Promote sustainability: Supports recycling and a circular economy.</li>
<h3>✅ What We Do with Recovered Plastic</h3>
<h4>♻️ 1. Manufacture New Products</h4>
<p>Recovered plastic is processed into raw materials (like plastic pellets or flakes) that can be used to manufacture new products.<p>

<h5>Common Products Made from Recycled Plastic:</h5>
<p>Plastic Type	New Products Made<p>
  <li>PET:Water bottles, polyester fabrics, carpets, clothing, containers</li>
  <li>HDPE:Pipes, detergent bottles, bins, buckets, outdoor furniture, playground equipment</li>
  <li>LDPE:Trash bags, grocery bags, floor tiles, furniture, squeeze bottles</li>
  <li>PP:Battery cases, automotive parts, chairs, storage boxes, textiles</li>
  <li>PS:Insulation boards, decorative moldings, light switch panels, foam packaging</li>
  <li>Mixed Plastics:Construction materials, synthetic lumber, tiles, fences, benches</li>

  <h4>🏗️ 2. Construction and Infrastructure</h4>
<li>Plastic Roads: Mixed plastic waste is used to make durable and weather-resistant road surfaces.</li>
<li>Plastic Bricks and Tiles: Strong, lightweight construction materials from compressed plastic.</li>
  <li>Fencing, Poles, and Decking: From recycled HDPE and LDPE.</li>
  <li> Panels: Especially from expanded polystyrene (EPS) foam.</li>
  <h4>👚 3. Textile and Clothing</h4>
<li>Polyester Fabric: PET bottles are converted into polyester threads for making clothes, bags, shoes, and carpets.</li>
  <li>Backpacks, Jackets, and Sportswear: Brands use recycled plastic textiles.</li>
  <h4>🏠 4. Household and Consumer Items</h4>
  <li>Kitchenware (trays, bowls, containers).</li>
  <li>Storage bins, buckets, flower pots.</li>
  <li>Outdoor furniture (chairs, tables).</li>
  <li>Toys and household accessories.</li>

  <h4>🚗 5. Automotive and Industrial Applications</h4>
  <li>Car bumpers, dashboards, interior panels.</li>
  <li>Battery casings, cable insulations, and piping.</li>
  <li>Pallets and crates for industrial transport.</li>

  <h4>🌍 6. Energy Generation (If Not Recyclable)</h4>
<li>Waste-to-Energy Plants: Non-recyclable plastics are incinerated in specialized plants to produce electricity or heat.</li>
  <li>Fuel Production: Through pyrolysis, plastics are converted into diesel or synthetic oils used for industrial fuel.</li>

  <h4>🔄 7. Chemical Feedstock (Through Advanced Recycling)</h4>
  <li>Recovered plastics are broken down into basic chemicals (monomers) and used to make:</li>
  <li>New plastics of virgin quality.</li>
  <li>Synthetic fuels, lubricants, or wax.</li>
  <li>Industrial chemicals.</li>

  <h4>💡 8. Innovative Uses of Recovered Plastic</h4>
  <li>3D Printing Filaments: Plastic waste converted into filaments for 3D printing.</li>
  <li>Eco-friendly Furniture: Designer furniture from recycled plastics.</li>
  <li>Art Installations: Artists use plastic waste to create awareness sculptures and displays.</li>

  <h4>🚫 9. What We Avoid with Recovered Plastic</h4>
<li>Landfills: Reduces the amount of plastic dumped into landfills.</li>
  <li>Ocean Pollution: Prevents plastic from entering rivers and oceans.</li>
  <li>Air Pollution: Reduces open burning of plastic waste.</li>

  <h3>🔥 Real-World Examples</h3>
  <li>Nike: Converts recycled plastic bottles into shoes and apparel.</li>
  <li>The Ocean Cleanup: Uses ocean plastic to make products like sunglasses.</li>
<li>Plastic Roads in India: Many Indian states are using recycled plastics for building durable roads.</li>

  <h3>✅ Conclusion</h3>
<p>Recovered plastic is a valuable resource. Instead of polluting the environment, it is transformed into a wide range of useful products—from roads and clothes to furniture and industrial materials. Recycling plastic conserves resources, saves energy, and helps build a sustainable future.</p>

<p>Plastic recovery is an essential process to manage plastic waste responsibly. It helps in reducing pollution, conserving resources, and creating new products, turning waste into something valuable rather than allowing it to harm our planet.</p>
  </div>

    <div class="btn-row">
        <button onclick="goTo('wastagePage')">Next</button>
        <button onclick="goTo('consumptionPage')">Previous</button>
    </div>
</div>

<!-- Wastage -->
<div class="page" id="wastagePage">
    <h2>Wastage</h2>
  <div class="h-left">
  <h3>🔍 What is Plastic Wastage?</h3>
<p>Plastic wastage refers to any plastic material that is discarded after use and is not reused, recycled, or properly managed. This includes items like plastic bags, bottles, packaging, straws, containers, and microplastics. Most plastic waste ends up in landfills, oceans, or the natural environment, where it takes hundreds of years to break down.</p>
  <p>Wastage happens when plastics are improperly disposed. They harm marine life and the food chain. Reducing single-use plastics is critical.</p>

  <h3>♻️ Types of Plastic Waste</h3>
  <p>Plastic waste can be categorized into different types based on origin and usage:</p>

  <h4>1. Post-Consumer Plastic Waste</h4>
  <li>Waste generated after a product is used and discarded by the consumer.</li>
  <li>Examples: Plastic bottles, bags, food wrappers, toys.</li>

  <h4>2. Post-Industrial Plastic Waste</h4>
  <li>Waste generated during the manufacturing process before the product reaches consumers.</li>
  <li>Examples: Production scraps, defective parts, trimmings.</li>

  <h3>Single-Use Plastics</h3>
  <li>Designed for one-time use and immediate disposal.</li>
  <li>Examples: Straws, plastic cutlery, packaging films, take-away containers.</li>

  <h3>Microplastic Waste</h3>
<p>Tiny plastic particles (less than 5 mm) formed from the breakdown of larger plastics or found in cosmetics and synthetic clothes.</p>
  <p>These are difficult to remove and harmful to aquatic life.</p>

<h4>📊 Global Plastic Waste Statistics (as of recent data)<h4>
  <ol>
  <li>Over 400 million tons of plastic are produced every year.</li>
  <li>Nearly 50% of it is single-use plastic.</li>
  <li>Only 9% of plastic waste is recycled globally.</li>
  <li>About 11 million tons of plastic waste ends up in the ocean annually.</li>
  <li>By 2050, plastic in the ocean could outweigh fish (by mass) if no action is taken.</li>
  </ol>

  <h3>🌍 Environmental Impact of Plastic Wastage</h3>
  <ol>
    <li>Pollution: Plastic waste pollutes land, rivers, oceans, and air (when burned).</li>
    <li>Wildlife Harm: Marine and land animals often mistake plastic for food, leading to injuries or death.</li>
    <li>Non-Biodegradability: Plastics can take 500 to 1000 years to decompose.</li>
    <li>Human Health Risk: Microplastics enter the food chain and can affect human health.</li>
    <li>Climate Change: Production and breakdown of plastic emit greenhouse gases.</li>
  </ol>

  <h3>🚮 Common Sources of Plastic Waste:</h3>
  <li>Household waste (bottles, wrappers, containers).</li>
  <li>Industrial packaging and shipping materials.</li>
  <li>Fishing gear (nets, lines, ropes).</li>
  <li>Fast food and delivery packaging.</li>
  <li>Synthetic clothing fibers (from washing machines).</li>
  <li>Healthcare waste (gloves, syringes, PPE).</li>

  <h3>✅ How to Reduce Plastic Wastage?</h3>
  <ol>
    <li>Refuse single-use plastics.</li>
    <li>Reduce plastic consumption.</li>
    <li>Reuse plastic items where safe.</li>
    <li>Recycle plastics responsibly.</li>
    <li>Rethink packaging and design choices.</li>
    <li>Raise Awareness through education and community programs.</li>
  </ol>

  <h3>🧠 Why Should We Care About Plastic Wastage?</h3>
  <li>Protects Wildlife: Reducing plastic waste saves marine and land animals from harm.</li>
  <li>Protects Ecosystems: Clean environments support biodiversity and agriculture.</li>
  <li>Saves Resources: Recycling reduces the need for new raw materials.</li>
  <li>Supports Sustainable Development: Helps achieve global environmental goals like SDG 14 (Life Below Water) and SDG    12 (Responsible Consumption and Production).</li>

  <h3>📈 Future Projections</h3>
  <p>If we continue our current habits:</p>
<ol>
  <li>By 2050, there could be more plastic than fish in the ocean by weight.</li>
  <li>Global plastic production is projected to triple by 2060.</li>
  <li>Only 20% of plastic will be recycled, if proper systems aren't implemented.</li>
  </ol>

  <h3>🌱 Solutions to Plastic Wastage</h3>
  <h4>For Individuals:</h4>
  <li>Carry a reusable water bottle, shopping bag, and straw.</li>
  <li>Avoid plastic-wrapped fruits and vegetables.</li>
  <li>Choose products made from biodegradable materials.</li>

  <h4>For Communities:</h4>
  <li>Conduct plastic clean-up drives.</li>
  <li>Install recycling bins in public places.</li>
  <li>Encourage plastic-free festivals and events.</li>

  <h4>For Industries:</h4>
  <li>Shift to eco-friendly packaging.</li>
  <li>Design for recyclability (known as eco-design).</li>
  <li>Use recycled plastic in manufacturing.</li>

  <h4>For Governments:</h4>
  <li>Ban harmful single-use plastics.</li>
  <li>Incentivize recycling industries.</li>
  <li>Educate citizens on proper waste segregation.</li>

  <h3>✨ Final Thoughts</h3>
<p>Plastic wastage is not just about trash—it’s about how we value our environment and future. It reflects our choices, our awareness, and our responsibility. By learning, acting, and spreading awareness, we can transform the way we handle plastic and move toward a cleaner, healthier, and plastic-wise planet.</p>
  <p>Let’s unite to reduce plastic wastage and truly “Re-Plastic the Future”.</p>
  </div>
    <div class="btn-row">
        <button onclick="goTo('materialsPage')">Next</button>
        <button onclick="goTo('recoveryPage')">Previous</button>
    </div>
</div>

<!-- Raw Materials -->
<div class="page" id="materialsPage">
    <h2>Raw Materials</h2>
    <div class="h-left">
  <h3>🔍 What Are Plastic Raw Materials?</h3>
<p>Plastic raw materials are the essential substances used in the creation of plastic products. These materials, primarily derived from natural resources like crude oil and natural gas, undergo various chemical processes to form polymers—the basic building blocks of all plastics. These raw materials can be natural or synthetic and serve as the foundation for producing plastic items used in everyday life, from bottles and bags to vehicles and medical tools.</p>
  <p>Derived from crude oil and natural gas, key raw materials include ethylene, propylene. The shift towards bio-plastics and recycling raw materials is key for sustainability.</p>

  <h3>🔬 Types of Plastic Raw Materials</h3>
  <p>Plastic raw materials can be broadly classified into two categories:</p>
  
  <h4>1. Natural Raw Materials</h4>
<p>These are naturally occurring substances that are extracted and refined for plastic production.</p>
<li>Crude Oil: The primary source for most plastics. Through refining, crude oil is broken down into components like naphtha, which is crucial in plastic manufacturing.</li>
<li>Natural Gas: A cleaner alternative to oil, used to produce ethylene and propylene—key ingredients in plastic polymers.</li>
  <li>Coal: Used less frequently, but still a source of chemicals used in certain plastics.</li>
<li>Biomass: Renewable resources like corn, sugarcane, and potatoes are used to make biodegradable plastics (e.g., PLA - polylactic acid).</li>

  <h4>2. Synthetic Chemicals (Monomers)</h4>
<p>Monomers are small molecules that link together to form polymers (plastics). They are often derived from refined oil or gas.</p>
<li>Ethylene (C₂H₄) – used to make polyethylene (PE), one of the most common plastics used in bags and packaging.</li>
<li>Propylene (C₃H₆) – used to create polypropylene (PP), found in containers, ropes, and carpets.</li>
<li>Vinyl Chloride (C₂H₃Cl) – the basis of polyvinyl chloride (PVC), used in pipes, flooring, and cables.</li>
<li>Styrene (C₈H₈) – used to produce polystyrene (PS), found in disposable cups, plates, and insulation.</li>
<li>Terephthalic Acid & Ethylene Glycol – used to produce PET (polyethylene terephthalate), commonly used in bottles and textiles.</li>

  <h3>🧪 From Raw Material to Plastic: The Process</h3>
<ol>
  <li>Extraction: Natural resources like oil and gas are extracted from the Earth.</li>
  <li>Refining: These resources are refined into chemicals like naphtha.</li>
  <li>Polymerization: Monomers are chemically bonded to form long-chain polymers.</li>
  <li>Compounding: Polymers are mixed with additives to improve flexibility, strength, or color.</li>
  <li>Manufacturing: The plastic material is shaped into products through molding or extrusion.</li>
  </ol>

  <h3>🌍 Environmental Impact</h3>
  <p>The use of fossil fuels in plastic raw material production contributes to:</p>
<ol>
  <li>Greenhouse gas emissions.</li>
  <li>Resource depletion.</li>
  <li>Pollution during extraction and refining.</li>
  </ol>
<p>That’s why there's growing interest in bio-based raw materials like starch, cellulose, and algae to create eco-friendly bioplastics.</p>

  <h3>♻️ Why Understanding Raw Materials Matters?</h3>
  <p>By understanding the origin of plastic, we can:</p>
  <li>Reduce our dependency on non-renewable resources.</li>
  <li>Encourage the development of sustainable alternatives.</li>
  <li>Support recycling initiatives.</li>
  <li>Educate others on choosing eco-friendly plastic products.</li>

  <h3>🌟 Benefits of Using Recycled Raw Materials</h3>
<ol>
  <li>♻️ Reduces landfill waste.</li>
  <li>⚡ Saves up to 80% energy compared to new plastic production.</li>
  <li>🌿 Reduces pollution and carbon footprint.</li>
  <li>🏭 Supports a circular economy.</li>
  <li>💸 Cuts costs for manufacturers and consumers.</li>
  </ol>

  <h3>✅ Conclusion:</h3>
<p>Plastic raw materials are the foundation of modern plastic production. Whether derived from oil, gas, or renewable biomass, these materials play a crucial role in shaping our world. However, with increasing plastic pollution and environmental concerns, it's vital to explore greener alternatives and promote responsible production and recycling practices.</p>
  </div>
    <div class="btn-row">
        <button onclick="goTo('processPage')">Next</button>
        <button onclick="goTo('wastagePage')">Previous</button>
    </div>
</div>

<!-- Recycling Process -->
<div class="page" id="processPage">
    <h2>Recycling Process</h2>
  <div class="h-left">
  <h3>Introduction</h3>
  <p>Plastic recycling is the process of recovering used plastic waste and turning it into new, usable products. This helps reduce pollution, save natural resources, and minimize the amount of plastic that ends up in oceans and landfills.</p>
    <p>Stages include collection, sorting, washing, shredding, melting into pellets, then remanufacturing. It saves resources and cuts emissions.</p>
  <h3>🌍 Why is Plastic Recycling Important?</h3>
  <li>Plastics take hundreds of years to decompose.</li>
  <li>Burning plastics releases toxic gases.</li>
  <li>Recycling reduces the need for new plastic production, saving oil and energy.</li>
  <li>It helps protect marine life, animals, and the environment.</li>
  <h3>♻️ Plastic Recycling Steps Explained:</h3>
  <h4>1. 🛍️ Collection</h4>
<li>Plastics are gathered from homes, businesses, and public areas using bins, bags, and trucks.</li>
  <li>This is the first step to gather enough material for recycling.</li>
  <h4>2. 📦 Sorting</h4>
  <li>The plastics are sorted based on type (e.g., PET, HDPE), color, and quality.</li>
  <li>Sorting is important because different plastics require different processing methods.</li>
  <h4>3. 💧 Washing</h4>
  <li>Plastics are washed to remove dirt, food residue, labels, and other contaminants.</li>
  <li>Clean plastic ensures a better-quality recycled product.</li>
  <h4>4. ✂️ Shredding</h4>
  <li>The clean plastics are cut into small flakes or pieces using shredding machines.</li>
  <li>This helps with easier melting and handling in later stages.</li>
  <h4>5. 🔥 Melting</h4>
  <li>The plastic flakes are melted at specific temperatures based on plastic type.</li>
  <li>This turns the plastic into a thick liquid for reshaping.</li>
  <h4>6. 🧊 Moulding</h4>
  <li>The melted plastic is poured into moulds to shape it into new products.</li>
  <li>The plastic cools and hardens into the new form.</li>
  <h4>7. 🆕 New Products</h4>
  <li>The final products (like bottles, chairs, or containers) are ready for use again.</li>
<li>These are sold or distributed, giving old plastic a new life.</li>
  </div>
  
    <div class="btn-row">
        <button onclick="goTo('reusePage')">Next</button>
        <button onclick="goTo('materialsPage')">Previous</button>
    </div>
</div>

<!-- Reuse -->
<div class="page" id="reusePage">
    <h2>Reuse</h2>
  <div class="h-left">
  <h3>♻️ Plastic Reuse: A Smart Step Toward a Cleaner Future</h3>
  <h3>🌍 What is Plastic Reuse?</h3>
<p>Plastic reuse means using plastic items more than once instead of throwing them away after a single use. Unlike recycling, which breaks plastic down and remakes it into new products, reuse involves using the original item again, often for the same or a different purpose.</p>
  
  <h4>For example:</h4>
  <li>Using plastic containers to store food.</li>
  <li>Reusing plastic water bottles.</li>
  <li>Repurposing old plastic jars as plant pots or pen holders.</li>
  
  <h3>❓ Why Should We Reuse Plastic?</h3>
  <p>Reusing plastic is important because it:</p>
  <li>🛑 Reduces Waste: Less plastic ends up in landfills and oceans.</li>
  <li>🌿 Protects the Environment: Fewer new plastic items need to be produced, which means less pollution.</li>
  <li>💰 Saves Money: Reusing plastic items saves money for individuals and communities.</li>
  <li>⚡ Saves Energy: Making new plastic requires a lot of energy. Reuse cuts down this energy demand.</li>
  <li>🐢 Protects Wildlife: Reusing plastic prevents it from becoming litter that harms marine life and animals.</li>
  
  <h3>✅ How Can We Reuse Plastic?</h3>
  <p>Here are some simple and creative ways to reuse plastic in daily life:</p>
  <li>🥤 Reuse plastic bottles to store water or as bird feeders.</li>
  <li>🌱 Use old containers as planters for growing herbs or flowers.</li>
  <li>🖍️ Turn used jars into storage containers for pencils, buttons, or screws.</li>
  <li>🧺 Reuse grocery bags for shopping or as trash bin liners.</li>
  <li>🎨 Use plastic parts in art and craft projects at school.</li>

  <h3>🚫 Avoiding Single-Use Plastic</h3>
<p>Single-use plastics like straws, bags, and cutlery are used once and thrown away. Instead, try to:</p>
  <li>Carry a reusable water bottle.</li>
  <li>Bring your own shopping bag.</li>
  <li>Use metal or wooden cutlery instead of plastic.</li>

  <h3>🌟 Benefits of Reusing Plastic</h3>
  <ul>
  <li>✨ Less pollution in water and air.</li>
  <li>🏞️ Cleaner surroundings and healthier ecosystems.</li>
  <li>🌍 Helps in achieving Sustainable Development Goals (SDGs) like:<l>
<ul>
  <li>SDG 12: Responsible Consumption and Production</li>
  <li>SDG 14: Life Below Water</li>
  <li>SDG 13: Climate Action</li>
  </ul>
    </ul>
 
    <h3>Did You Know?</h3>
    <ol>
    <li>It takes up to 1,000 years for plastic to decompose.</li>
    <li>Reusing one plastic bottle can save enough energy to power a light bulb for 3 hours.</li>
    <li>If just 1 in 10 people reused a plastic bag, billions of bags could be saved each year.</li>
    </ol>

    <h3>🧠 Final Thought</h3>
<p>Reusing plastic is a simple habit that makes a big impact. If each of us starts reusing plastic items instead of tossing them after one use, we can protect our planet for future generations. Let’s rethink plastic, reduce our waste, and reuse what we already have.</p>
    <p>Together, we can Re-Plastic the Future! 🌿💚</p>
    </div>
    <div class="btn-row">
        <button onclick="goTo('gamePage')">Next</button>
        <button onclick="goTo('processPage')">Previous</button>
    </div>
</div>

<!-- Recycling Game -->
<div class="page" id="gamePage">
    <h1>♻️ Recycling Game</h1>
    <div id="start-screen">
      <button id="start-btn">Start Game</button>
    </div>

    <div id="quiz-container" style="display: none;">
      <div id="question-symbol"></div>
      <div id="question-text"></div>
      <div id="options-container"></div>
      <p id="result-text"></p>
      <div class="nav-buttons">
        <button id="prev-btn">Previous</button>
        <button id="next-btn">Next</button>
      </div>
    </div>

    <div id="congrats-screen" style="display: none;">
      <h2>🎉 Congratulations on completing the game! 🎉</h2>
      <div class="animation"></div>
      <button id="view-answers-btn">Visit Answers</button>
      <button id="play-again-btn">Play Again</button>
    </div>

    <div id="answers-screen" style="display: none;">
      <h2>✅ Correct Answers</h2>
      <ul id="answers-list"></ul>
      <button id="play-again-btn-2">Play Again</button>
    </div>
  </div>
    <div class="btn-row">
        <button onclick="goTo('problemPage')">Next</button>
        <button onclick="goTo('reusePage')">Previous</button>
    </div>
</div>

<!-- Problem Solving Box -->
<div class="page" id="problemPage">
    <h2>Problem Solving Box</h2>
    <p>Share your area problem regarding plastic pollution:</p>
    <input type="text" id="name" placeholder="Name">
    <select id="country">
        <option>India</option><option>United States</option><option>United Kingdom</option><option>Canada</option><option>Australia</option>
        <option>Germany</option><option>France</option><option>China</option><option>Japan</option><option>Russia</option>
    </select><br>
    <input type="text" id="state" placeholder="State">
    <input type="text" id="city" placeholder="City">
    <input type="text" id="area" placeholder="Area">
    <textarea id="problem" placeholder="Describe your problem"></textarea><br>
    <button onclick="showSolution()">Submit</button>
    <div id="solutionBox"></div>
    <div class="btn-row">
        <button onclick="goTo('thankPage')">Next</button>
        <button onclick="goTo('gamePage')">Previous</button>
    </div>
</div>

<!-- Thank You Page -->
<div class="page" id="thankPage">
    <h2>THANKS FOR VISITING OUR WEBSITE</h2>
    <p>🌍 "Be the change you wish to see in the world." — Mahatma Gandhi<br>
    ♻️ "Recycle today for a better tomorrow."<br>
    🌱 "Small acts, when multiplied by millions, can transform the world."</p>
    <div class="btn-row">
        <button onclick="goTo('iconsPage')">Back to Menu</button>
        <button onclick="goTo('problemPage')">Previous</button>
    </div>
</div>

    <script src="script.js"></script>
</body>
</html>