---
title: "Smart Expenses: registrar gastos automáticamente desde el correo"
description: "Automatización para procesar y clasificar movimientos bancarios a partir de correos electrónicos y registrarlos en Google Sheets."
pubDate: "2026-12-09"
image: "/projectImage/smart-expenses.png"
tags: ["Python", "GitHub Actions", "Gmail", "Google Sheets"]
---

## Resumen

**Smart Expenses** es una automatización en Python que lee los correos de movimientos bancarios, los clasifica por categoría y los registra en Google Sheets. Se puede ejecutar a mano o automáticamente todos los días a las 20:00 (hora de Madrid) con GitHub Actions.

<!-- TODO: contar por qué la hiciste y qué resultado te dio. -->

## Cómo funciona

1. Se conecta al correo por **IMAP** y recupera los mensajes que coinciden con unos filtros (remitente, asunto y fecha).
2. **Extrae** de cada correo los datos del gasto.
3. **Clasifica** cada movimiento en una categoría según reglas predefinidas.
4. **Registra** los resultados en una hoja de Google Sheets mediante una cuenta de servicio de Google.

Un workflow de **GitHub Actions** lo ejecuta todos los días, así el registro de gastos se mantiene al día sin intervención manual.

<!-- TODO: decisiones técnicas, dificultades y qué aprendiste. -->

## Tecnologías

- Python
- IMAP / Gmail
- Google Sheets API
- GitHub Actions

## Links

- [Código en GitHub](https://github.com/matiassanroman/smart_expenses)
