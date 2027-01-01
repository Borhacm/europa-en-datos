from . import dentro, elige, gigantes

THEME = {"id": "desigualdad", "es": "Desigualdad y pobreza", "en": "Inequality and poverty"}
ORDER = 17

BUILDERS = [*gigantes.BUILDERS, *elige.BUILDERS, *dentro.BUILDERS]
