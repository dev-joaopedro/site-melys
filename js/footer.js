/* =====================================================
   footer.js — Injeta o footer HTML em todas as páginas
===================================================== */

function renderFooter() {
  const root = window.ROOT_PATH || './';

  const html = `
    <footer class="site-footer" role="contentinfo">
      <div class="container">
        <div class="footer-grid">

          <!-- Brand -->
          <div>
            <span class="footer-brand-name">Melys Candle</span>
            <p class="footer-brand-desc">
              Acender uma vela é abrir espaço para o descanso, a leveza e o conforto.
              Aqui, cada fragrância é pensada para acolher sua rotina com delicadeza.
            </p>
            <div class="footer-socials">
              <a href="https://instagram.com/melys_candle" target="_blank" rel="noopener"
                class="footer-social-btn" aria-label="Instagram da Melys Candle">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener"
                class="footer-social-btn" aria-label="Facebook da Melys Candle">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener"
                class="footer-social-btn" aria-label="TikTok da Melys Candle">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
                </svg>
              </a>
              <a href="https://wa.me/5535998962302" target="_blank" rel="noopener"
                class="footer-social-btn" aria-label="WhatsApp da Melys Candle">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Links -->
          <nav aria-label="Links institucionais">
            <h3 class="footer-col-title">Institucional</h3>
            <ul class="footer-links">
              <li><a href="#" class="footer-link">Contato</a></li>
              <li><a href="#" class="footer-link">Quem Somos</a></li>
              <li><a href="#" class="footer-link">Trocas e Devoluções</a></li>
              <li><a href="#" class="footer-link">Política de Privacidade</a></li>
              <li><a href="#" class="footer-link">Termos de Uso</a></li>
            </ul>
          </nav>

          <!-- Collections -->
          <nav aria-label="Coleções">
            <h3 class="footer-col-title">Coleções</h3>
            <ul class="footer-links">
              <li><a href="${root}pages/haven.html" class="footer-link">Haven</a></li>
              <li><a href="${root}pages/classicas.html" class="footer-link">Clássicas</a></li>
              <li><a href="${root}pages/personalizados.html" class="footer-link">Personalizados</a></li>
              <li><a href="${root}pages/decorativas.html" class="footer-link">Decorativas</a></li>
              <li><a href="${root}pages/acessorios.html" class="footer-link">Acessórios</a></li>
              <li><a href="${root}pages/momentos.html" class="footer-link">Momentos</a></li>
            </ul>
          </nav>

          <!-- Info -->
          <div>
            <h3 class="footer-col-title">Fale Conosco</h3>
            <p class="footer-info-item">
              <strong style="color:var(--caramel)">WhatsApp</strong><br>
              <a href="https://wa.me/5535998962302" class="footer-link">(35) 99896-2302</a>
            </p>
            <p class="footer-info-item">
              <strong style="color:var(--caramel)">Instagram</strong><br>
              <a href="https://instagram.com/melys_candle" target="_blank" rel="noopener"
                class="footer-link">@melys_candle</a>
            </p>
            <p class="footer-info-item" style="color:var(--caramel);font-size:0.72rem;font-weight:500;letter-spacing:0.14em;text-transform:uppercase;margin-top:20px;margin-bottom:10px;">
              Formas de Pagamento
            </p>
            <div class="footer-payments">
              <span class="payment-chip">Pix</span>
              <span class="payment-chip">Cartão</span>
              <span class="payment-chip">Boleto</span>
              <span class="payment-chip">Parcelado</span>
            </div>
          </div>
        </div>

        <p class="footer-bottom">
          © 2026 Melys Candle. Todos os direitos reservados. Feito com ♥ e muito aroma.
        </p>
      </div>
    </footer>
  `;

  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) placeholder.innerHTML = html;
}
