from . import dentro, elige, gigantes

THEME = {"id": "agricultura", "es": "Agricultura y alimentación", "en": "Farming and food"}
ORDER = 15

BUILDERS = [*gigantes.BUILDERS, *elige.BUILDERS, *dentro.BUILDERS]
