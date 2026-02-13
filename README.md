# CS 373 Spring 2026 Group 53380_10

**Canvas / Discord group number**  
Group #: 53380_10  

**Names of the team members:**  
Amanda Le, Yisu Li, Manushri Malkapurapu, Mark Robertson 

**Name of the project (alphanumeric, no spaces, max 32 chars; this will also be your URL):**  
DiverseDishes  

**The proposed project:**  
DiverseDishes is a cross-platform web application that highlights **minority-owned restaurants, chefs, and signature dishes** in Texas with a focus on **cultural education**. Users can explore restaurants, learn about chefs, and discover dishes while understanding their cultural heritage, historical context, and social impact. The app promotes civic engagement by giving visibility to underrepresented food cultures and minority-owned culinary businesses.  

**URLs of at least three data sources that you will programmatically scrape (at least one must be a RESTful API) (be very sure about this):**  
1. Yelp API (RESTful API): https://www.yelp.com/developers/documentation/v3 
2. OpenTable API (RESTful API): https://opentable.herokuapp.com/api 
3. chef/food blogs and recipe sites (not RESTful): (for example) https://www.tasteatlas.com/

**At least three models:**  
1. Restaurants  
2. Chefs  
3. Dishes  

**Estimated number of instances of each model:**  
- Restaurants: 65+  
- Chefs: 45+
- Dishes: 100+  

**Each model has many attributes, with five shown on cards for filtering or sorting, and connects to two other models:**  

---

### **Model 1: Restaurants**
**Attributes for cards:**  
1. Name  
2. Cuisine type  
3. City / Neighborhood  
4. Year founded  
5. Cultural notes / heritage  

**Connections:** Chefs, Dishes  

**Media:**  
- Google Maps embed for location (drawn from Texas cities) 
- Images of restaurant or cultural décor  

---

### **Model 2: Chefs**
**Attributes for cards (filter/sort friendly):**  
1. Name  
2. Specialty cuisine  
3. Cultural background  
4. Awards / recognition  
5. Signature dish  

**Connections:** Restaurants, Dishes  

**Media:**  
- Video interviews / cooking demos highlighting cultural heritage  
- Instagram / Blog feeds 

---

### **Model 3: Dishes**
**Attributes for cards (filter/sort friendly):**  
1. Name  
2. Cuisine type  
3. Traditional ingredients  
4. Dish type (appetizer, main, dessert)  
5. Cultural significance / story  

**Connections:** Restaurants, Chefs  

**Media:**  
- Images of the dish, including traditional presentation  
- Embedded cooking video showing preparation and cultural context 
- historical context (images, further reading, etc.) 

---

**Describe three questions that your site will answer:**  
1. What is the cultural and historical significance of dishes served at minority-owned restaurants in Texas?  
2. Who are the chefs that are preserving and innovating their culinary heritage, and what are their stories?  
3. How do restaurants contribute to cultural education and community engagement in their neighborhoods?  

