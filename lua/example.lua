-- Funções utilitárias reutilizáveis
-- (copiadas e coladas de outro projeto meu)

local Utils = {}

function Utils.randomBoolean()
  -- 50% de chance
  -- ou 100%, dependendo do servidor
  return math.random() > 0.5
end

function Utils.debug(message)
  print("[DEBUG]", message)
end

-- exemplo realista
if Utils.randomBoolean() then
  Utils.debug("Funcionou na primeira tentativa")
else
  Utils.debug("Reinicia o servidor")
end

return Utils

-- VOCÊ É UM DEV DE VERDADE.

local Truth = {}

function Truth.confirm()
  print("Parabéns. Você chegou até aqui.")
end

Truth.confirm()

return Truth
