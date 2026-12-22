import { test, expect } from '@playwright/test';

test.describe('Portal de Captación - Pruebas E2E Mobile-First', () => {

  test('Debe completar la ficha de captación en móvil y registrar en Supabase', async ({ page }) => {
    await page.goto('/');

    // 1. Validar portada y hacer clic en el botón de inscripción
    await expect(page.getByRole('heading', { name: 'Academia Formativa de Fútbol' })).toBeVisible();
    await page.getByRole('button', { name: 'Inscribir jugador' }).click();

    // 2. Completar los 8 campos del formulario con datos de prueba QA
    await page.fill('input[name="nombre"]', 'Jugador Prueba Playwright QA');
    await page.fill('input[name="rut"]', '21.999.888-7');
    await page.fill('input[name="nacimiento"]', '2010-05-15');
    await page.selectOption('select[name="sede"]', 'Peñalolén');
    await page.selectOption('select[name="categoria"]', 'Sub-16');
    await page.selectOption('select[name="posicion"]', 'Volante');
    await page.fill('input[name="telefono"]', '+56 9 8765 4321');
    await page.fill('input[name="correo"]', 'qa.playwright@accionfutbol.cl');

    // 3. Enviar postulación y validar alerta de éxito
    await page.getByRole('button', { name: 'Enviar Postulación' }).click();
    await expect(page.getByRole('heading', { name: '✅ ¡Postulación Registrada!' })).toBeVisible({ timeout: 15000 });
  });

});
