// src/functions/validateCPF.js
// Azure Functions v4 (Node.js) - HTTP Trigger

function onlyDigits(value = "") {
  return String(value).replace(/\D/g, "");
}

function isAllSameDigits(cpf) {
  return cpf.split("").every((d) => d === cpf[0]);
}

function calcDigit(base, factor) {
  let total = 0;
  for (let i = 0; i < base.length; i++) {
    total += Number(base[i]) * (factor - i);
  }
  const mod = total % 11;
  return mod < 2 ? 0 : 11 - mod;
}

function validateCPF(input) {
  const cpf = onlyDigits(input);

  if (cpf.length !== 11) {
    return { valid: false, reason: "CPF deve conter 11 dígitos." };
  }

  if (isAllSameDigits(cpf)) {
    return { valid: false, reason: "CPF inválido (dígitos repetidos)." };
  }

  const base9 = cpf.slice(0, 9);
  const d1 = calcDigit(base9, 10);
  const base10 = base9 + d1;
  const d2 = calcDigit(base10, 11);

  const expected = base10 + d2;
  const valid = expected === cpf;

  return valid
    ? { valid: true }
    : { valid: false, reason: "Dígitos verificadores não conferem." };
}

function corsHeaders() {
  return {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
  };
}

module.exports = async function (context, req) {
  // Preflight (CORS)
  if (req.method === "OPTIONS") {
    context.res = { status: 204, headers: corsHeaders(), body: "" };
    return;
  }

  const cpfValue = (req.query && req.query.cpf) || (req.body && req.body.cpf);

  if (!cpfValue) {
    context.res = {
      status: 400,
      headers: corsHeaders(),
      body: {
        valid: false,
        error: "Parâmetro 'cpf' é obrigatório (querystring ou body).",
      },
    };
    return;
  }

  const result = validateCPF(cpfValue);
  const sanitized = onlyDigits(cpfValue);

  context.res = {
    status: result.valid ? 200 : 400,
    headers: corsHeaders(),
    body: {
      input: String(cpfValue),
      cpf: sanitized,
      ...result,
    },
  };
};
