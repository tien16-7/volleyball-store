import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // imports: [HttpClientTestingModule],
      declarations: [HomeComponent]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have featured categories', () => {
    expect(component.featuredCategories.length).toBeGreaterThan(0);
  });

  it('should format price correctly', () => {
    const price = 1000000;
    const formattedPrice = component.formatPrice(price);
    expect(formattedPrice).toBe('1.000.000');
  });

  it('should initialize with empty new products array', () => {
    expect(component.newProducts).toBeDefined();
    expect(component.newProducts.length).toBe(0);
  });

//   // Test category structure
//   it('should have correct category structure', () => {
//     const firstCategory = component.featuredCategories[0];
//     expect(firstCategory).toHaveProperty('id');
//     expect(firstCategory).toHaveProperty('name');
//     expect(firstCategory).toHaveProperty('slug');
//     expect(firstCategory).toHaveProperty('image');
//     expect(firstCategory).toHaveProperty('description');
//   });
});