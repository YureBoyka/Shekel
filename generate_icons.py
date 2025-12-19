#!/usr/bin/env python3
"""
Script para gerar ícone PNG em Base64 para PWA
Requer: pip install Pillow
"""

from PIL import Image, ImageDraw, ImageFont
import base64
from io import BytesIO

def create_shekel_icon(size=512):
    """Cria ícone Shekel em PNG"""
    # Cores
    primary_color = (31, 78, 120)      # #1F4E78
    secondary_color = (255, 184, 28)    # #FFB81C
    accent_color = (255, 200, 64)       # #FFC840
    
    # Criar imagem
    img = Image.new('RGBA', (size, size), color=(0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Background gradient (simulado com retângulo preenchido)
    draw.rectangle([(0, 0), (size, size)], fill=primary_color)
    
    # Desenhar carteira/bolsa
    wallet_x = size // 4
    wallet_y = size // 4
    wallet_w = size // 2
    wallet_h = size // 3
    
    # Corpo da carteira
    draw.rectangle(
        [(wallet_x, wallet_y), (wallet_x + wallet_w, wallet_y + wallet_h)],
        fill=secondary_color,
        outline=accent_color,
        width=3
    )
    
    # Aba da carteira
    draw.arc(
        [(wallet_x, wallet_y - wallet_h//3), (wallet_x + wallet_w, wallet_y)],
        start=0, end=180,
        fill=accent_color,
        width=3
    )
    
    # Moedas
    coin_y = wallet_y + wallet_h + size // 8
    coin_size = size // 8
    
    # Moeda 1 (Dólar)
    coin1_x = wallet_x + wallet_w // 4
    draw.ellipse(
        [(coin1_x - coin_size, coin_y - coin_size), 
         (coin1_x + coin_size, coin_y + coin_size)],
        fill=(255, 215, 0),
        outline=secondary_color,
        width=2
    )
    
    # Moeda 2 (Euro)
    coin2_x = wallet_x + wallet_w - wallet_w // 4
    draw.ellipse(
        [(coin2_x - coin_size, coin_y - coin_size), 
         (coin2_x + coin_size, coin_y + coin_size)],
        fill=(255, 199, 0),
        outline=secondary_color,
        width=2
    )
    
    # Salvar como PNG
    buffer = BytesIO()
    img.save(buffer, format='PNG')
    png_data = buffer.getvalue()
    
    return png_data

def create_icon_variants():
    """Cria variantes de ícone para diferentes tamanhos"""
    sizes = [192, 512, 1024]
    
    for size in sizes:
        png_data = create_shekel_icon(size)
        
        # Salvar arquivo PNG
        with open(f'icon-{size}x{size}.png', 'wb') as f:
            f.write(png_data)
        
        # Gerar Base64
        b64 = base64.b64encode(png_data).decode('utf-8')
        
        with open(f'icon-{size}x{size}.txt', 'w') as f:
            f.write(f"data:image/png;base64,{b64}")
        
        print(f"✅ Criado icon-{size}x{size}.png")

if __name__ == '__main__':
    try:
        create_icon_variants()
        print("\n✅ Ícones criados com sucesso!")
    except ImportError:
        print("❌ Erro: Pillow não instalado")
        print("Execute: pip install Pillow")
