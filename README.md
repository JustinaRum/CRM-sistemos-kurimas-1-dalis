# Mini CRM

„Angular“ vartotojo sąsaja įmonių ir jų kontaktinių asmenų registracijai.

## Funkcijos

- Įmonės duomenų forma su validacija.
- Dinaminis kontaktinių asmenų sąrašas (`FormArray`).
- Galimybė pridėti ir pašalinti kontaktus.
- Paspaudus „Registruoti įmonę“, validūs duomenys išvedami naršyklės konsolėje.
- Prisitaikantis dizainas kompiuteriams ir telefonams.

## Paleidimas

```bash
npm install
npm start
```

Naršyklėje atidarykite `http://localhost:4200`. Konsolę atidarykite paspaudę `F12` ir pasirinkę **Console**.

## Validacija

- Įmonės pavadinimas: privalomas, 2–30 simbolių.
- Įmonės kodas: tik skaičiai, neprivalomas.
- PVM kodas: tik skaičiai arba `LT` ir skaičiai, neprivalomas.
- El. paštas: privalomas ir turi būti galiojantis.
- Telefonas: formatas `+37065312345`, 10–12 simbolių, neprivalomas.
- Kontaktinio asmens vardas ir pavardė: privalomi, ne trumpesni nei 2 simboliai.
