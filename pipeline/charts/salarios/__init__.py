from . import dentro, elige, gigantes

THEME = {"id": "salarios", "es": "Salarios y salario mínimo", "en": "Wages and minimum wages"}
ORDER = 16

BUILDERS = [*gigantes.BUILDERS, *elige.BUILDERS, *dentro.BUILDERS]
