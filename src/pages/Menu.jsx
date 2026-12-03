
import '../App.css'
import './Menu.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Menu() {
  return (
    <div className="website">
        <Navbar />
      {/* Menu Hero */}
      <section className="menu-hero">
        <p className="section-subtitle">A JOURNEY OF FLAVOURS</p>
        <h1>Discover Our <span>Menu</span></h1>
        <p>
          Explore our carefully curated selection of dishes,
          prepared with passion and the finest ingredients.
        </p>
      </section>

      {/* Menu Navigation */}
      <div className="menu-navigation">
        <a href="#starters">Starters</a>
        <a href="#main-courses">Main Courses</a>
        <a href="#pasta">Pasta & Risotto</a>
        <a href="#desserts">Desserts</a>
        <a href="#beverages">Beverages</a>
      </div>

      {/* Starters */}
      <section className="food-section" id="starters">
        <div className="food-heading">
          <p className="section-subtitle">BEGIN YOUR EXPERIENCE</p>
          <h2>Our <span>Starters</span></h2>
        </div>

        <div className="food-grid">

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=700" alt="Fresh garden salad" />
            <div className="food-info">
              <h3>Garden Fresh Salad</h3>
              <p>Fresh greens, cherry tomatoes and our signature dressing.</p>
              <span>AED 35</span>
            </div>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=700" alt="Bruschetta" />
            <div className="food-info">
              <h3>Classic Bruschetta</h3>
              <p>Toasted bread topped with fresh tomatoes and herbs.</p>
              <span>AED 32</span>
            </div>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700" alt="Gourmet appetizer" />
            <div className="food-info">
              <h3>Chef's Special Bites</h3>
              <p>A delightful selection of our chef's favourite bites.</p>
              <span>AED 42</span>
            </div>
          </div>

        </div>
      </section>

      {/* Main Courses */}
      <section className="food-section" id="main-courses">
        <div className="food-heading">
          <p className="section-subtitle">THE HEART OF OUR MENU</p>
          <h2>Main <span>Courses</span></h2>
        </div>

        <div className="food-grid">

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700" alt="Grilled meat dish" />
            <div className="food-info">
              <h3>Grilled Perfection</h3>
              <p>Expertly grilled with aromatic herbs and rich flavours.</p>
              <span>AED 95</span>
            </div>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700" alt="Grilled fish" />
            <div className="food-info">
              <h3>Signature Seafood</h3>
              <p>Delicately prepared seafood with a refreshing finish.</p>
              <span>AED 110</span>
            </div>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700" alt="Roasted chicken" />
            <div className="food-info">
              <h3>Herb Roasted Chicken</h3>
              <p>Tender roasted chicken with our chef's special herbs.</p>
              <span>AED 78</span>
            </div>
          </div>

        </div>
      </section>

      {/* Pasta */}
      <section className="food-section" id="pasta">
        <div className="food-heading">
          <p className="section-subtitle">A TASTE OF ITALY</p>
          <h2>Pasta & <span>Risotto</span></h2>
        </div>

        <div className="food-grid">

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700" alt="Italian pasta" />
            <div className="food-info">
              <h3>Signature Pasta</h3>
              <p>Fresh pasta tossed in a rich and creamy sauce.</p>
              <span>AED 65</span>
            </div>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=700" alt="Creamy risotto" />
            <div className="food-info">
              <h3>Creamy Mushroom Risotto</h3>
              <p>Slow-cooked risotto with mushrooms and parmesan.</p>
              <span>AED 72</span>
            </div>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=700" alt="Pasta with tomato sauce" />
            <div className="food-info">
              <h3>Classic Tomato Pasta</h3>
              <p>Italian-style pasta with fresh tomato and basil.</p>
              <span>AED 58</span>
            </div>
          </div>

        </div>
      </section>

      {/* Desserts */}
      <section className="food-section" id="desserts">
        <div className="food-heading">
          <p className="section-subtitle">SOMETHING SWEET</p>
          <h2>Our <span>Desserts</span></h2>
        </div>

        <div className="food-grid">

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=700" alt="Tiramisu dessert" />
            <div className="food-info">
              <h3>Classic Tiramisu</h3>
              <p>A delicate Italian dessert with layers of coffee flavour.</p>
              <span>AED 38</span>
            </div>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700" alt="Sweet dessert" />
            <div className="food-info">
              <h3>Sweet Delight</h3>
              <p>A beautifully crafted dessert for a perfect ending.</p>
              <span>AED 35</span>
            </div>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700" alt="Chocolate dessert" />
            <div className="food-info">
              <h3>Chocolate Indulgence</h3>
              <p>Rich chocolate flavours in every delicious bite.</p>
              <span>AED 42</span>
            </div>
          </div>

        </div>
      </section>

      {/* Beverages */}
      <section className="food-section" id="beverages">
        <div className="food-heading">
          <p className="section-subtitle">REFRESH YOUR MOMENT</p>
          <h2>Our <span>Beverages</span></h2>
        </div>

        <div className="food-grid">

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700" alt="Refreshing drink" />
            <div className="food-info">
              <h3>Fresh Fruit Cooler</h3>
              <p>A refreshing blend of seasonal fruits.</p>
              <span>AED 28</span>
            </div>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700" alt="Coffee" />
            <div className="food-info">
              <h3>Premium Coffee</h3>
              <p>Freshly brewed coffee with a rich aroma.</p>
              <span>AED 22</span>
            </div>
          </div>

          <div className="food-card">
            <img src="https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700" alt="Iced beverage" />
            <div className="food-info">
              <h3>Signature Iced Tea</h3>
              <p>A chilled tea infused with refreshing flavours.</p>
              <span>AED 25</span>
            </div>
          </div>

        </div>
      </section>
        <Footer />
    </div>
  )
}

export default Menu
