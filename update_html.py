import re
with open(r'c:\Users\microsoft\Desktop\Wep Zaraiy\marketplace.html', 'r', encoding='utf-8') as f:
    text = f.read()
def repl(m):
    product = m.group(1)
    price = m.group(2)
    return f'''<div style="display: flex; gap: 10px; margin-top: auto;">
                    <a href="checkout.html?product={product}&price={price}" class="btn btn-primary" style="flex: 1; padding: 10px 5px; font-size: 0.9rem;">شراء الآن <i class="fas fa-credit-card mr-1"></i></a>
                    <button class="btn btn-outline" style="flex: 1; padding: 10px 5px; font-size: 0.9rem;" onclick="addToCart('{product}', {price})">
                        للسلة <i class="fas fa-cart-plus"></i>
                    </button>
                </div>'''
text = re.sub(r'<button class="btn btn-outline btn-add-cart" onclick="addToCart\(\'(.*?)\', (\d+)\)">\s*.*?\s*</button>', repl, text)
with open(r'c:\Users\microsoft\Desktop\Wep Zaraiy\marketplace.html', 'w', encoding='utf-8') as f:
    f.write(text)
print("Done modifying marketplace.html")
