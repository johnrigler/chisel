(function () {
  //
  // Constants
  //
  const APP_NAME = "chisel";
  const APP_VERSION = window.CHISEL_RELEASE && window.CHISEL_RELEASE.version;
  if (!APP_VERSION) throw new Error("Load js/chisel.version.js before app.js.");
  const DEFAULT_CURRENCY_KEY = "litecoin";
  const STATUS_IDLE = "Idle";
  const STATUS_DONE = "Transaction sent successfully.";
  const ENTER_KEY = "Enter";
  const MANUAL_DRAFT_STORAGE_KEY = "chisel.manualEtchDraft.v1";
  const ARTIFACT_PAYLOAD_STORAGE_KEY = "chisel.pendingPayloadAnalyzer.v1";
  let recipientQrScanner = null;
  let recipientQrStopping = false;

  const LITECOIN_UNSPENDABLE_MODIFIERS = [
    "K", "L", "M", "N", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
    "a", "b", "c", "d", "e", "f", "g", "h"
  ];
  console.log("Chisel " + APP_VERSION);

  //
  // Currency registry
  //
  const CURRENCY_DEFINITIONS = {
    ravencoin: {
      key: "ravencoin",
      label: "Ravencoin",
      aliases: ["ravencoin", "Ravencoin", "rvn", "RVN"]
    },
    digibyte: {
      key: "digibyte",
      label: "Digibyte",
      aliases: ["digibyte", "Digibyte", "dgb", "DGB"]
    },
    litecoin: {
      key: "litecoin",
      label: "Litecoin",
      aliases: ["litecoin", "Litecoin", "ltc", "LTC"]
    },
    litecoinTestnet: {
      key: "litecoinTestnet",
      label: "Litecoin Testnet",
      aliases: ["litecoinTestnet", "litecoin-testnet", "Litecoin Testnet", "tltc", "TLTC"]
    },
    bitcoin: { key: "bitcoin", label: "Bitcoin", aliases: ["bitcoin", "btc", "BTC"] },
    bitcoinTestnet4: { key: "bitcoinTestnet4", label: "Bitcoin Testnet4", aliases: ["bitcoinTestnet4", "bitcoin-testnet4", "bitcoinTestnet", "tbtc4"] },
    bsv: { key: "bsv", label: "Bitcoin SV", aliases: ["bsv", "BSV", "bitcoin-sv"] },
    bsvTestnet: { key: "bsvTestnet", label: "Bitcoin SV Testnet", aliases: ["bsvTestnet", "bsv-testnet", "tbsv"] }
  };

  //
  // Elements
  //
  const elems = {
    currency: document.querySelector("#currency"),
    senderWif: document.querySelector("#senderWif"),
    saveCredentialButton: document.querySelector("#saveCredentialButton"),
    feeRvn: document.querySelector("#feeRvn"),
    feeLabel: document.querySelector("#feeLabel"),
    opReturnAscii: document.querySelector("#opReturnAscii"),
    opReturnHex: document.querySelector("#opReturnHex"),
    ipfsField: document.querySelector("#ipfsField"),
    recipientRows: document.querySelector("#recipientRows"),
    addRecipientButton: document.querySelector("#addRecipientButton"),
    unspendableKind: document.querySelector("#unspendableKind"),
    unspendablePhrase: document.querySelector("#unspendablePhrase"),
    unspendableAmount: document.querySelector("#unspendableAmount"),
    addUnspendableButton: document.querySelector("#addUnspendableButton"),
    spendableAddress: document.querySelector("#spendableAddress"),
    spendableAmount: document.querySelector("#spendableAmount"),
    addSpendableButton: document.querySelector("#addSpendableButton"),
    recipientQrScanButton: document.querySelector("#recipientQrScanButton"),
    recipientQrDialog: document.querySelector("#recipientQrDialog"),
    recipientQrReader: document.querySelector("#recipientQrReader"),
    recipientQrValue: document.querySelector("#recipientQrValue"),
    closeRecipientQrButton: document.querySelector("#closeRecipientQrButton"),
    commonAddressSelect: document.querySelector("#commonAddressSelect"),
    addCommonAddressButton: document.querySelector("#addCommonAddressButton"),
    showSenderAddressQrButton: document.querySelector("#showSenderAddressQrButton"),
    searchSenderAddressButton: document.querySelector("#searchSenderAddressButton"),
    checkFundsButton: document.querySelector("#checkFundsButton"),
    receiveMonitorStatus: document.querySelector("#receiveMonitorStatus"),
    senderAddressQrDialog: document.querySelector("#senderAddressQrDialog"),
    senderAddressQrCode: document.querySelector("#senderAddressQrCode"),
    senderAddressQrValue: document.querySelector("#senderAddressQrValue"),
    senderAddressQrTitle: document.querySelector("#senderAddressQrTitle"),
    recipientTotalRvn: document.querySelector("#recipientTotalRvn"),
    recipientTotalLabel: document.querySelector("#recipientTotalLabel"),
    estimatedCostRvn: document.querySelector("#estimatedCostRvn"),
    estimatedCostLabel: document.querySelector("#estimatedCostLabel"),
    rpcUrl: document.querySelector("#rpcUrl"),
    rpcUrlLabel: document.querySelector("#rpcUrlLabel"),
    explorerUrl: document.querySelector("#explorerUrl"),
    explorerUrlLabel: document.querySelector("#explorerUrlLabel"),
    senderAddress: document.querySelector("#senderAddress"),
    utxoCount: document.querySelector("#utxoCount"),
    spendTotalRvn: document.querySelector("#spendTotalRvn"),
    spendTotalLabel: document.querySelector("#spendTotalLabel"),
    changeRvn: document.querySelector("#changeRvn"),
    changeLabel: document.querySelector("#changeLabel"),
    sendButton: document.querySelector("#sendButton"),
    draftRecordPreview: document.querySelector("#draftRecordPreview"),
    prepareDraftButton: document.querySelector("#prepareDraftButton"),
    utxoToVinButton: document.querySelector("#utxoToVinButton"),
    createRawButton: document.querySelector("#createRawButton"),
    signRawButton: document.querySelector("#signRawButton"),
    sendRawButton: document.querySelector("#sendRawButton"),
    loadManualFromReviewButton: document.querySelector("#loadManualFromReviewButton"),
    etchFixtureSelect: document.querySelector("#etchFixtureSelect"),
    loadEtchFixtureButton: document.querySelector("#loadEtchFixtureButton"),
    saveManualDraftButton: document.querySelector("#saveManualDraftButton"),
    restoreManualDraftButton: document.querySelector("#restoreManualDraftButton"),
    clearManualDraftButton: document.querySelector("#clearManualDraftButton"),
    exportRpcCommandsButton: document.querySelector("#exportRpcCommandsButton"),
    confirmManualBroadcast: document.querySelector("#confirmManualBroadcast"),
    manualUtxoJson: document.querySelector("#manualUtxoJson"),
    manualVinJson: document.querySelector("#manualVinJson"),
    manualVoutJson: document.querySelector("#manualVoutJson"),
    manualRawHex: document.querySelector("#manualRawHex"),
    manualSignedHex: document.querySelector("#manualSignedHex"),
    manualRpcCommands: document.querySelector("#manualRpcCommands"),
    manualScratchJson: document.querySelector("#manualScratchJson"),
    wifScanButton: document.querySelector("#wifScanButton"),
    artifactScanButton: document.querySelector("#artifactScanButton"),
    recordScanButton: document.querySelector("#recordScanButton"),
    imageEncoderButton: document.querySelector("#imageEncoderButton"),
    payloadAnalyzerButton: document.querySelector("#payloadAnalyzerButton"),
    status: document.querySelector("#status"),
    version: document.querySelector("#version"),
    heroTitle: document.querySelector("#heroTitle"),
    heroText: document.querySelector("#heroText"),
    currencyHelp: document.querySelector("#currencyHelp"),
    accountJson: document.querySelector("#accountJson"),
    utxoJson: document.querySelector("#utxoJson"),
    vinJson: document.querySelector("#vinJson"),
    voutJson: document.querySelector("#voutJson"),
    buildPayloadJson: document.querySelector("#buildPayloadJson"),
    rawHex: document.querySelector("#rawHex"),
    decodedUnsignedJson: document.querySelector("#decodedUnsignedJson"),
    signedHex: document.querySelector("#signedHex"),
    decodedSignedJson: document.querySelector("#decodedSignedJson"),
    sendPayloadJson: document.querySelector("#sendPayloadJson"),
    sendResultJson: document.querySelector("#sendResultJson")
  };

  //
  // State
  //
  const state = {
    isLoading: false,
    isError: false,
    status: STATUS_IDLE,
    account: null,
    utxos: null,
    vin: null,
    vout: null,
    feeWasManuallyEdited: false,
    lastSuggestedFeeValue: "",
    buildPayload: null,
    rawHex: "",
    decodedUnsigned: null,
    signedHex: "",
    decodedSigned: null,
    sendPayload: null,
    sendResult: null,
    manualContext: null,
    expectedSendAccount: null,
    indexedSend: null,
    indexedGeneration: 0,
    indexedUnlocked: false,
    identityPrivateKeyHex: "",
    identityCompressed: true,
    identityAccounts: [],
    receiveWatchTimer: null,
    receiveWatchBusy: false,
    receiveWatchAddress: "",
    receiveWatchCurrency: "",
    receiveWatchHadZero: false,
    receiveWatchAlerted: false,
    lastUtxoCurrency: DEFAULT_CURRENCY_KEY
  };

  //
  // Currency helpers
  //
  function getSelectedCurrencyKey() {
    return elems.currency.value;
  }

  function isFeeInputUsingSuggestedValue() {
  return elems.feeRvn.value === "" || elems.feeRvn.value === state.lastSuggestedFeeValue;
}

 function tryGetCoinFromChisel(key) {
   if (typeof CHISEL === "undefined" || typeof CHISEL.getCoin !== "function") {
      return null;
    }

    try {
      const coin = CHISEL.getCoin(key);

      if (!coin) {
        return null;
      }

      return coin;
    } catch (error) {
      return null;
    }
  }

  function tryGetCoinFromAliases(aliases) {
    for (let i = 0; i < aliases.length; i += 1) {
      const coin = tryGetCoinFromChisel(aliases[i]);

      if (coin) {
        return coin;
      }
    }

    return null;
  }

  function tryBuildCoinFromGlobal(key) {
    switch (key) {
      case "ravencoin":
        if (typeof RAVENCOIN === "function") {
          return new RAVENCOIN();
        }
        break;

      case "digibyte":
        if (typeof DIGIBYTE === "function") {
          return new DIGIBYTE();
        }
        break;

      case "litecoin":
        if (window.LITECOIN && typeof CHISEL !== "undefined" && typeof CHISEL.getCoin === "function") {
          return CHISEL.getCoin("litecoin");
        }
        break;

      case "litecoinTestnet":
        if (typeof CHISEL !== "undefined" && typeof CHISEL.getCoin === "function") {
          return CHISEL.getCoin("litecoinTestnet");
        }
        break;

      default:
        break;
    }

    return null;
  }

  function resolveCoin(key) {
    const definition = CURRENCY_DEFINITIONS[key];

    if (!definition) {
      throw new Error("Unknown currency: " + key);
    }

    const chiselCoin = tryGetCoinFromAliases(definition.aliases);

    if (chiselCoin) {
      return chiselCoin;
    }

    const globalCoin = tryBuildCoinFromGlobal(key);

    if (globalCoin) {
      return globalCoin;
    }

    throw new Error("Currency is not available yet: " + definition.label);
  }

  function isCurrencyAvailable(key) {
    try {
      return Boolean(resolveCoin(key));
    } catch (error) {
      return false;
    }
  }

  function getAvailableCurrencyKeys() {
    return Object.keys(CURRENCY_DEFINITIONS).filter(function filterCurrencyKey(key) {
      return isCurrencyAvailable(key);
    });
  }

  function getDefaultCurrencyKey() {
    const availableKeys = getAvailableCurrencyKeys();

    if (availableKeys.indexOf(DEFAULT_CURRENCY_KEY) >= 0) {
      return DEFAULT_CURRENCY_KEY;
    }

    if (availableKeys.length > 0) {
      return availableKeys[0];
    }

    return DEFAULT_CURRENCY_KEY;
  }

function getCoin() {
  return CHISEL.getCoin(elems.currency.value || DEFAULT_CURRENCY_KEY);
}

  function getCoinName() {
    return getCoin().NAME;
  }

// Digibyte specific

function isTooLongMempoolChainError(message) {
  return /too-long-mempool-chain|too many unconfirmed ancestors/i.test(String(message || ""));
}

// Ravencoin specific
//
function isMempoolConflictChainError(message) {
  return /txn-mempool-conflict/i.test(String(message || ""));
}


  //
  // Generic helpers
  //
  function setInputValue(elem, value) {
    elem.value = value;
  }

  function showElem(elem) {
    elem.classList.remove("hide");
  }

  function hideElem(elem) {
    elem.classList.add("hide");
  }

  function escapeHtml(string) {
    return String(string)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatJsonSyntax(value) {
    const json = JSON.stringify(value, null, 2);

    return escapeHtml(json)
      .replace(
        /("(?:\\u[\da-fA-F]{4}|\\[^u]|[^\\"])*"\s*:?)|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+\-]?\d+)?)/g,
        function replaceToken(match) {
          if (/^"/.test(match)) {
            if (/:$/.test(match)) {
              return '<span class="json-key">' + match + "</span>";
            }

            return '<span class="json-string">' + match + "</span>";
          }

          if (match === "true" || match === "false") {
            return '<span class="json-boolean">' + match + "</span>";
          }

          if (match === "null") {
            return '<span class="json-null">' + match + "</span>";
          }

          return '<span class="json-number">' + match + "</span>";
        }
      )
      .replace(/([{}\[\],:])/g, '<span class="json-punctuation">$1</span>');
  }

  function normalizeHex(hex) {
    return String(hex).trim().replace(/^0x/i, "").replace(/\s+/g, "");
  }

  function isHex(value) {
    return /^[0-9a-fA-F]*$/.test(value);
  }

  function stringToHex(string) {
    const encoder = new TextEncoder();
    const bytes = encoder.encode(string);

    return Array.from(bytes, function mapByte(byte) {
      return byte.toString(16).padStart(2, "0");
    }).join("");
  }


function getRecipientRows() {
  if (!elems.recipientRows) {
    return [];
  }

  return Array.from(elems.recipientRows.querySelectorAll(".recipientRow"));
}

function getRecipientRowValues() {
  return getRecipientRows().map(function mapRecipientRow(row) {
    const addressInput = row.querySelector(".recipientAddress");
    const amountInput = row.querySelector(".recipientAmount");

    return {
      row: row,
      address: addressInput ? addressInput.value.trim() : "",
      amountText: amountInput ? amountInput.value.trim() : "",
      outputType: row.getAttribute("data-output-type") || "standard",
      note: row.getAttribute("data-note") || ""
    };
  });
}

function getRecipientDraftsForFee() {
  return getRecipientRowValues().filter(function filterRecipientDraft(rowValues) {
    return rowValues.address !== "" || rowValues.amountText !== "";
  });
}

function getRecipientDraftCountForFee() {
  return getRecipientDraftsForFee().length;
}

function parseRecipients() {
  const coin = getCoin();
  const seenAddresses = {};

  return getRecipientRowValues()
    .filter(function filterBlankRecipient(rowValues) {
      return rowValues.address !== "" || rowValues.amountText !== "";
    })
    .map(function mapRecipient(rowValues, index) {
      const rowNumber = index + 1;

      if (!rowValues.address) {
        throw new Error("Recipient " + rowNumber + " is missing an address.");
      }

      if (!rowValues.amountText) {
        throw new Error("Recipient " + rowNumber + " is missing an amount.");
      }

      const amountUnits = coin.coinToUnits(rowValues.amountText);
      if (amountUnits <= 0) throw new Error("Recipient " + rowNumber + " amount must be greater than zero.");
      const amountNumber = coin.unitsToCoin(amountUnits);

      if (seenAddresses[rowValues.address]) {
        throw new Error("Duplicate recipient address: " + rowValues.address);
      }

      seenAddresses[rowValues.address] = true;

      return {
        address: rowValues.address,
        amount: amountNumber,
        amountUnits: amountUnits,
        outputType: rowValues.outputType,
        note: rowValues.note
      };
    });
}

function getLooseRecipientTotalUnits() {
  const coin = getCoin();
  return CHISEL.transactionSafety.sum(getRecipientRowValues().map(function (row) {
    return row.amountText ? coin.coinToUnits(row.amountText) : 0;
  }));
}

function sumRecipientUnits(recipients) {
  return CHISEL.transactionSafety.sum(recipients.map(function (recipient) { return recipient.amountUnits; }));
}

function updateRecipientCostPreview() {
  const coin = getCoin();
  try {
    const total = getLooseRecipientTotalUnits();
    const fee = coin.coinToUnits(elems.feeRvn.value || "0");
    if (elems.recipientTotalRvn) elems.recipientTotalRvn.value = coin.unitsToCoin(total).toFixed(8);
    if (elems.estimatedCostRvn) elems.estimatedCostRvn.value = coin.unitsToCoin(CHISEL.transactionSafety.sum([total, fee])).toFixed(8);
  } catch (error) {
    if (elems.recipientTotalRvn) elems.recipientTotalRvn.value = "Invalid decimal amount";
    if (elems.estimatedCostRvn) elems.estimatedCostRvn.value = "Check amounts / fee";
  }
  if (window.CHISEL_RECORD_PREVIEW) window.CHISEL_RECORD_PREVIEW.refresh();
}

function createRecipientRow(address, amount, options) {
  options = options || {};
  const row = document.createElement("div");
  const addressInput = document.createElement("input");
  const amountInput = document.createElement("input");
  const removeButton = document.createElement("button");

  row.className = options.outputType === "unspendable" ? "recipientRow unspendableRecipient" : "recipientRow";
  row.setAttribute("data-output-type", options.outputType || "standard");
  row.setAttribute("data-note", options.note || "");

  addressInput.className = "recipientAddress";
  addressInput.type = "text";
  addressInput.placeholder = "recipient address";
  addressInput.spellcheck = false;
  addressInput.value = address || "";

  amountInput.className = "recipientAmount";
  amountInput.type = "number";
  amountInput.min = "0";
  amountInput.step = "0.00000001";
  amountInput.placeholder = "amount";
  amountInput.value = amount || "";

  removeButton.className = "removeRecipientButton";
  removeButton.type = "button";
  removeButton.textContent = "X";

  addressInput.oninput = function onRecipientAddressInput() {
    setSuggestedFeeValue();
  };

  amountInput.oninput = function onRecipientAmountInput() {
    setSuggestedFeeValue();
  };

  removeButton.onclick = function onRemoveRecipient() {
    row.remove();
    setSuggestedFeeValue();
  };

  row.append(addressInput, amountInput, removeButton);

  return row;
}

function addRecipientRow(address, amount, options) {
  elems.recipientRows.append(createRecipientRow(address, amount, options));
  setSuggestedFeeValue();
}


function isLitecoinCurrencyKey(currencyKey) {
  return currencyKey === "litecoin" || currencyKey === "litecoinTestnet";
}

function getUnspendableModifierOptions() {
  const currencyKey = getSelectedCurrencyKey() || DEFAULT_CURRENCY_KEY;
  const coin = getCoin();

  // Do not depend only on the coin plugin here. This pulldown is a GUI control,
  // so make Litecoin explicit and deterministic even if a stale coin object or
  // browser cache is in play. The set was discovered by scanning all 58 L?x
  // Base58 second-character candidates.
  if (isLitecoinCurrencyKey(currencyKey)) {
    return LITECOIN_UNSPENDABLE_MODIFIERS.map(function mapLitecoinModifier(modifier) {
      return { value: modifier, label: modifier + " - Litecoin L?x valid" };
    });
  }

  if (coin.UNSPENDABLE_MODIFIERS && coin.UNSPENDABLE_MODIFIERS.length) {
    return coin.UNSPENDABLE_MODIFIERS.map(function mapModifier(modifier) {
      return { value: String(modifier), label: String(modifier) + " - chain-safe modifier" };
    });
  }

  return [
    { value: "A", label: "A - person / name" },
    { value: "B", label: "B - transport / source" },
    { value: "C", label: "C - subject / title" },
    { value: "D", label: "D - IPFS first half" },
    { value: "E", label: "E - IPFS second half" }
  ];
}

function setUnspendableKindOptions() {
  if (!elems.unspendableKind) {
    return;
  }

  const previousValue = elems.unspendableKind.value;
  const options = getUnspendableModifierOptions();
  const preferredValue = options.some(function hasPrevious(option) {
    return option.value === previousValue;
  }) ? previousValue : options[0].value;

  elems.unspendableKind.innerHTML = "";

  options.forEach(function appendUnspendableOption(optionData) {
    const option = document.createElement("option");

    option.value = optionData.value;
    option.textContent = optionData.label;

    elems.unspendableKind.append(option);
  });

  elems.unspendableKind.value = preferredValue;
  elems.unspendableKind.setAttribute("data-currency", getSelectedCurrencyKey() || DEFAULT_CURRENCY_KEY);
}

function getUnspendableFirstCharacter() {
  const coin = getCoin();

  if (coin.NAME === "ravencoin") {
    return "R";
  }

  if (coin.NAME === "digibyte") {
    return "D";
  }

  return String(coin.UNSPENDABLE_PREFIX || "R").charAt(0) || "R";
}

function getDefaultUnspendableAmount() {
  const coin = getCoin();

  if (coin.NAME === "ravencoin") {
    return "0.002";
  }

  if (coin.NAME === "digibyte") {
    return "0.00001";
  }

  return coin.DEFAULT_BURN_AMOUNT || "0.00001";
}

function setDefaultUnspendableAmount(force) {
  if (!elems.unspendableAmount) {
    return;
  }

  if (force || !elems.unspendableAmount.value) {
    elems.unspendableAmount.value = getDefaultUnspendableAmount();
  }
}

async function addUnspendableRecipientFromTool() {
  const second = elems.unspendableKind ? elems.unspendableKind.value : "C";
  const phrase = elems.unspendablePhrase ? elems.unspendablePhrase.value.trim() : "";
  const amount = elems.unspendableAmount ? elems.unspendableAmount.value.trim() : "";
  const prefix = getUnspendableFirstCharacter() + second + "x";
  let address;

  if (!phrase) {
    throw new Error("Unspendable phrase is required.");
  }

  if (!amount || Number(amount) <= 0) {
    throw new Error("Unspendable burn amount must be greater than zero.");
  }

  if (!window.CHISEL_UNSPENDABLE || typeof window.CHISEL_UNSPENDABLE.generate !== "function") {
    throw new Error("js/chisel.unspendable.js is required before unspendable addresses can be generated.");
  }

  address = await window.CHISEL_UNSPENDABLE.generate(prefix, phrase);
  addRecipientRow(address, amount, {
    outputType: "unspendable",
    note: prefix + " " + phrase
  });
  elems.unspendablePhrase.value = "";
}

function addSpendableRecipientFromTool() {
  const address = elems.spendableAddress ? elems.spendableAddress.value.trim() : "";
  const amount = elems.spendableAmount ? elems.spendableAmount.value.trim() : "";

  if (!address) {
    throw new Error("Spendable recipient address is required.");
  }

  if (!amount || Number(amount) <= 0) {
    throw new Error("Spendable recipient amount must be greater than zero.");
  }

  addRecipientRow(address, amount, {
    outputType: "standard",
    note: "spendable recipient"
  });

  if (elems.spendableAddress) elems.spendableAddress.value = "";
  if (elems.spendableAmount) elems.spendableAmount.value = "";
}

async function setCommonAddressOptions() {
  const select=elems.commonAddressSelect,api=window.CHISEL_THUNDERWORDS;
  if(!select||!api)return;
  const currency=getSelectedCurrencyKey(), previous=select.value;
  select.innerHTML="";
  const placeholder=document.createElement("option");placeholder.value="";placeholder.textContent="Choose "+currency+" Thunderword…";select.append(placeholder);
  if(elems.addCommonAddressButton)elems.addCommonAddressButton.disabled=true;
  try{await api.prepareIndexes();}catch(_){}
  if(currency!==getSelectedCurrencyKey())return;
  const coin=getCoin();
  for(const entry of api.listSendIndexes(currency)){
    try{await api.validateIndexAddress(currency,entry.address);}catch(_){continue;}
    if(currency!==getSelectedCurrencyKey())return;
    const option=document.createElement("option");option.value=entry.address;
    option.textContent=entry.label+" · "+entry.address;
    const defaults={ravencoin:"0.002",litecoin:"0.002",digibyte:"0.0006"};
    option.setAttribute("data-amount",entry.burnAmount||defaults[currency]||getDefaultUnspendableAmount());
    option.setAttribute("data-custom",entry.group==="custom"?"1":"0");
    select.append(option);
  }
  if(Array.from(select.options).some(o=>o.value===previous))select.value=previous;
  if(elems.addCommonAddressButton)elems.addCommonAddressButton.disabled=coin.CAN_SEND===false||select.options.length<=1;
}

function addCommonAddressFromTool() {
  const select = elems.commonAddressSelect;
  const option = select && select.options ? select.options[select.selectedIndex] : null;
  const address = select ? select.value : "";
  const amount = option ? option.getAttribute("data-amount") || getDefaultUnspendableAmount() : getDefaultUnspendableAmount();

  if (!address) throw new Error("Choose a suggested address first.");
  const coin=getCoin(), api=window.CHISEL_THUNDERWORDS;
  if(coin.CAN_SEND===false||!api||!api.listSendIndexes(coin.NAME).some(entry=>entry.address===address))throw Error("Choose a Thunderword belonging to the active Send currency.");
  addRecipientRow(address, amount, {
    outputType: option?.getAttribute("data-custom")==="1"?"standard":"unspendable",
    note: option ? option.textContent : "suggested address"
  });
}

function clearRecipientRows() {
  elems.recipientRows.innerHTML = "";
  setSuggestedFeeValue();
}

function rejectRecipientsUsingChangeAddress(recipients, changeAddress) {
  recipients.forEach(function rejectMatchingRecipient(recipient) {
    if (recipient.address === changeAddress) {
      throw new Error("Recipient address duplicates the send-back/change address: " + changeAddress);
    }
  });
}

function setFeeUnitsValue(feeUnits) {
  const coin = getCoin();
  const feeValue = coin.unitsToCoin(Number(feeUnits)).toFixed(8);

  elems.feeRvn.value = feeValue;
  elems.feeRvn.dispatchEvent(new Event("input", { bubbles: true }));
  elems.feeRvn.dispatchEvent(new Event("change", { bubbles: true }));
}



  function resolveOpReturnHex() {
    const ascii = elems.opReturnAscii.value.trim();
    const hex = normalizeHex(elems.opReturnHex.value);

    if (ascii && hex) {
      throw new Error("Use either OP_RETURN ASCII or OP_RETURN HEX, not both.");
    }

    if (ascii) {
      return stringToHex(ascii);
    }

    if (hex) {
      if (!isHex(hex)) {
        throw new Error("OP_RETURN HEX contains non-hex characters.");
      }

      if (hex.length % 2 !== 0) {
        throw new Error("OP_RETURN HEX must have an even number of characters.");
      }

      return hex.toLowerCase();
    }

    return "";
  }

  function resolveIpfsField() {
    const value = elems.ipfsField ? elems.ipfsField.value.trim() : "";

    if (!value) {
      return "";
    }

    if (/\s/.test(value)) {
      throw new Error("IPFS field cannot contain whitespace.");
    }

    return value;
  }

  function getFormValues() {
    const coin = getCoin();
    const recipients = parseRecipients();
    const ipfsField = resolveIpfsField();

    return {
      rpcUrl: elems.rpcUrl.value.trim(),
      explorerUrl: elems.explorerUrl.value.trim(),
      senderWif: elems.senderWif.value.trim(),
      feeUnits: coin.coinToUnits(elems.feeRvn.value),
      opReturnHex: resolveOpReturnHex(),
      ipfsField: ipfsField,
      hasIpfsField: Boolean(ipfsField),
      recipients: recipients,
      extraRecipientCount: recipients.length
    };
  }

  function getTransportValues() {
    const coin = getCoin();

    return {
      rpcUrl: elems.rpcUrl ? elems.rpcUrl.value.trim() : "",
      explorerUrl: elems.explorerUrl ? elems.explorerUrl.value.trim() : "",
      senderWif: elems.senderWif ? elems.senderWif.value.trim() : "",
      feeUnits: coin.coinToUnits(elems.feeRvn && elems.feeRvn.value ? elems.feeRvn.value : "0"),
      opReturnHex: "",
      ipfsField: "",
      hasIpfsField: false,
      recipients: [],
      extraRecipientCount: 0
    };
  }

  function validateTransportValues(coin, values) {
    if (!values.rpcUrl && !coin.USES_THIRD_PARTY_PROVIDERS) {
      throw new Error("RPC URL is required.");
    }

    if (coin.REQUIRES_EXPLORER && !values.explorerUrl) {
      throw new Error("Explorer URL is required for " + coin.DISPLAY_NAME + ".");
    }
  }

  async function makeClientForValues(coin, values) {
    const client = coin.USES_THIRD_PARTY_PROVIDERS ? null : new CHISEL(values.rpcUrl);

    if (client) {
      await client.load();
    }

    return client;
  }

  function parseManualJsonTextarea(elem, label) {
    const text = elem && elem.value ? elem.value.trim() : "";

    if (!text) {
      throw new Error(label + " is empty.");
    }

    try {
      return JSON.parse(text);
    } catch (error) {
      throw new Error(label + " is not valid JSON: " + (error.message || String(error)));
    }
  }

  function getManualHex(elem, label) {
    const text = elem && elem.value ? elem.value.trim() : "";
    const normalized = normalizeHex(text);

    if (!normalized) {
      throw new Error(label + " is empty.");
    }

    if (!isHex(normalized) || normalized.length % 2 !== 0) {
      throw new Error(label + " must be even-length hex.");
    }

    return normalized.toLowerCase();
  }

function getResolvedOpReturnHexForFee() {
  const ascii = elems.opReturnAscii.value.trim();
  const hex = normalizeHex(elems.opReturnHex.value);

  if (ascii && hex) {
    return "";
  }

  if (ascii) {
    return stringToHex(ascii);
  }

  if (hex && isHex(hex) && hex.length % 2 === 0) {
    return hex.toLowerCase();
  }

  return "";
}

  function buildSendBackVout(address, changeUnits, opReturnHex, ipfsField, recipients) {
    const coin = getCoin();
    const vout = {};
    // Exact Bitcoin spend: do not manufacture a zero-value change output.
    // No dust is silently converted to miner fees; selection requires exact zero or non-dust change.
    if (!(coin.NAME === "bitcoin" && changeUnits === 0 && recipients.length > 0)) {
      vout[address] = coin.unitsToCoin(changeUnits);
    }

    recipients.forEach(function appendRecipientVout(recipient) {
      vout[recipient.address] = coin.unitsToCoin(recipient.amountUnits);
    });

    if (opReturnHex) {
      vout.data = opReturnHex;
    }

    if (ipfsField) {
      vout.ipfs = ipfsField;
    }

    return vout;
  }

  //
  // DOM setters
  //
  function setAppVersion() {
    const label = APP_NAME + " v" + APP_VERSION;
    elems.version.textContent = label;
    document.title = "Chisel " + APP_VERSION;
    window.CHISEL_APP_VERSION = APP_VERSION;
  }

function setCurrencyOptions() {
  const coins = CHISEL.getCoins();

  elems.currency.innerHTML = "";

  coins.forEach(function appendCoinOption(coin) {
    const option = document.createElement("option");

    option.value = coin.NAME;
    option.textContent = coin.DISPLAY_NAME || coin.NAME;

    elems.currency.append(option);
  });

  // Polygon is a navigation target, not a registered UTXO coin plugin.
  const polygonOption = document.createElement("option");
  polygonOption.value = "polygon";
  polygonOption.textContent = "Polygon (POL)";
  elems.currency.append(polygonOption);

  let requestedCurrency = DEFAULT_CURRENCY_KEY;
  try {
    const requested = new URL(window.location.href).searchParams.get("coin");
    if (requested && requested !== "polygon" && requested !== "evm" && CHISEL.coins[requested]) requestedCurrency = requested;
  } catch (error) {}
  elems.currency.value = requestedCurrency;
  state.lastUtxoCurrency = requestedCurrency;
  const headerCurrency = document.querySelector("#headerCurrency");
  if (headerCurrency) {
    headerCurrency.replaceChildren(...Array.from(elems.currency.options, function (item) {
      const option=item.cloneNode(true);
      option.textContent=CHISEL.coins[item.value]?.TICKER||item.textContent;
      return option;
    }));
    headerCurrency.value=requestedCurrency;
  }
}

function setCurrencyForm() {

  console.log("setCurrencyForm currency =", elems.currency.value);
  console.log("installed coins =", CHISEL.getCoins().map(function mapCoin(coin) {
    return coin.NAME;
  }));

  const currencyKey = elems.currency.value || DEFAULT_CURRENCY_KEY;
  if (currencyKey === "polygon") {
    elems.heroTitle.textContent = "Send on Polygon";
    elems.heroText.textContent = "Use the Polygon workbench to inspect EVM transactions and send reviewed contract calls through a local Chisel WIF, MetaMask or Backpack on Polygon mainnet (chain 137).";
    elems.currencyHelp.textContent = "Polygon is an EVM ledger. Select it to open the Polygon workbench; the same WIF can derive a Polygon account for local signing.";
    return;
  }
  const coin = CHISEL.getCoin(currencyKey);

  elems.heroTitle.textContent = (coin.ACCOUNT_ONLY ? "Receive " : "Send ") + (coin.DISPLAY_NAME || coin.NAME);
  elems.heroText.textContent = coin.ACCOUNT_ONLY ? coin.HERO_TEXT : "Receive " + (coin.TICKER || coin.NAME) + " at the derived address, watch for incoming funds, then build, sign, and send locally. " + (coin.HERO_TEXT || "");
  elems.currencyHelp.textContent = coin.HELP_TEXT || "";
  elems.feeLabel.textContent = "Fee (" + coin.TICKER + ")";
  elems.spendTotalLabel.textContent = "Spend total (" + coin.TICKER + ")";
  elems.changeLabel.textContent = "Send-back amount (" + coin.TICKER + ")";
  elems.recipientTotalLabel.textContent = "Recipient total (" + coin.TICKER + ")";
  elems.estimatedCostLabel.textContent = "Recipients + fee (" + coin.TICKER + ")";
  elems.rpcUrlLabel.textContent = coin.USES_THIRD_PARTY_PROVIDERS ? "Provider list" : (coin.REQUIRES_EXPLORER ? "RPC URL" : "RPC / API URL");

 // setInputValue(elems.feeRvn, coin.DEFAULT_FEE || "");
  setSuggestedFeeValue(true);
  setInputValue(elems.rpcUrl, coin.DEFAULT_RPC_URL || "");
  setInputValue(elems.explorerUrl, coin.DEFAULT_EXPLORER_URL || "");
  if (elems.rpcUrl) elems.rpcUrl.disabled = coin.ACCOUNT_ONLY === true;

  if (coin.REQUIRES_EXPLORER) {
    showElem(elems.explorerUrl);
    showElem(elems.explorerUrlLabel);
    elems.explorerUrlLabel.textContent = "Explorer URL";
  } else {
    hideElem(elems.explorerUrl);
    hideElem(elems.explorerUrlLabel);
  }

  if (coin.MIN_FEE) {
    elems.currencyHelp.textContent =
      (coin.HELP_TEXT || "") +
      " Minimum enforced fee floor: " +
      coin.unitsToCoin(coin.MIN_FEE).toFixed(8) +
      " " +
      coin.TICKER +
      ".";
  }

  setUnspendableKindOptions();
  setDefaultUnspendableAmount(true);
  setCommonAddressOptions();
  updateRecipientCostPreview();
  render();
}

  // Diagnostics are metadata-only. Never send WIFs, addresses, signed hex,
  // transaction payloads, or arbitrary provider error text to FileProxy.
  function logSafeSendStage(stage, outcome) {
    const checkbox = document.querySelector("#fileProxyDiagnostics");
    if (!checkbox || !checkbox.checked) return;
    const allowed = ["utxo-request", "broadcast-start", "broadcast-ok", "broadcast-error"];
    if (!allowed.includes(stage)) return;
    const field = document.querySelector("#portalFileProxyUrl");
    const base = String(field && field.value || "https://rigler.org/fileproxy").replace(/\/$/, "");
    if (!/^https:\/\//i.test(base)) return;
    const record = { app: "chisel", version: APP_VERSION, stage: stage, outcome: outcome === "error" ? "error" : "info", at: new Date().toISOString() };
    const filename = "chisel-diagnostics/" + Date.now() + "-" + Math.random().toString(36).slice(2, 10) + ".json";
    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, 3500);
    fetch(base + "/save?filename=" + encodeURIComponent(filename), {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record), signal: controller.signal
    }).catch(function () {}).finally(function () { clearTimeout(timer); });
  }

  function setStatusMessage(message, isError) {
    state.status = message;
    state.isError = Boolean(isError);
    // Render only local, allowlisted metadata. A QR failure must never affect Send.
    try { window.CHISEL_SEND_DIAGNOSTIC?.update(state.isError, elems.currency?.value); } catch (_) {}
    if (window.chiselActivity) {
      // Local diagnostics sanitize actual errors; remote stage logging stays metadata-only.
      window.chiselActivity("Send", isError ? message :
        message === STATUS_IDLE ? "Ready" :
        message === STATUS_DONE ? "Transaction sent successfully" : "State updated",
        isError ? "error" : "info");
    }
    render();
  }

  function setLoadingState(isLoading) {
    state.isLoading = Boolean(isLoading);
    render();
  }

  function setAccountData(account) {
    state.account = account;
    setInputValue(elems.senderAddress, account.address);
    render();
  }

  function setUtxoData(utxos) {
    const coin = getCoin();

    state.utxos = utxos;
    setInputValue(elems.utxoCount, String(utxos.length));
    setInputValue(elems.spendTotalRvn, coin.unitsToCoin(CHISEL.sumUtxoSatoshis(utxos)).toFixed(8));
    render();
  }

  function setVinData(vin) {
    state.vin = vin;
    render();
  }

  function setVoutData(vout) {
    state.vout = vout;
    render();
  }

  function setBuildPayloadData(buildPayload) {
    state.buildPayload = buildPayload;
    render();
  }

  function setRawHexData(rawHex) {
    state.rawHex = rawHex;
    render();
  }

  function setDecodedUnsignedData(decodedUnsigned) {
    state.decodedUnsigned = decodedUnsigned;
    render();
  }

  function setSignedHexData(signedHex) {
    state.signedHex = signedHex;
    render();
  }

  function setDecodedSignedData(decodedSigned) {
    state.decodedSigned = decodedSigned;
    render();
  }

  function setSendPayloadData(sendPayload) {
    state.sendPayload = sendPayload;
    render();
  }

  let lastSentTransactionId = "";

  function updateSendConfirmation(txid, ledgerSeen) {
    const normalizedTxid = String(txid || "").replace(/^0x/i, "").toLowerCase();
    if (!/^[0-9a-f]{64}$/.test(normalizedTxid)) return;
    if (lastSentTransactionId && normalizedTxid !== lastSentTransactionId) return;
    lastSentTransactionId = normalizedTxid;
    const confirmation = document.getElementById("sendConfirmation");
    if (!confirmation) return;
    confirmation.replaceChildren();
    confirmation.append(document.createTextNode(ledgerSeen ? "Seen by ledger. Transaction: " : "Broadcast accepted. Transaction: "));
    const a = document.createElement("a");
    const coin = getCoin();
    a.href = (coin.NAME === "litecoin" ? "https://litecoinspace.org/tx/" : coin.DEFAULT_EXPLORER_URL || "") + normalizedTxid;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = normalizedTxid;
    confirmation.appendChild(a);
    confirmation.append(document.createTextNode(ledgerSeen ? " · Ledger read verified the transaction." : " · Awaiting ledger confirmation."));
  }

  function setSendResultData(sendResult) {
    state.sendResult = sendResult;
    const txid = String(sendResult && (sendResult.txid || sendResult.result) || "");
    if (/^(?:0x)?[0-9a-fA-F]{64}$/.test(txid)) updateSendConfirmation(txid, false);
    else {
      const confirmation = document.getElementById("sendConfirmation");
      if (confirmation) confirmation.textContent = "Broadcast response received. Open Review for technical details.";
    }
    render();
  }

  window.addEventListener("chisel:publication", function (event) {
    const publication = event && event.detail && event.detail.publication;
    if (publication && publication.ledgerState === "seen") updateSendConfirmation(publication.txid, true);
  });

  function setChangeData(changeUnits) {
    const coin = getCoin();
    setInputValue(elems.changeRvn, coin.unitsToCoin(changeUnits).toFixed(8));
    render();
  }

function xxxxxxxxxxsetSuggestedFeeValue(force) {
  const coin = getCoin();
  const defaultFeeUnits = coin.coinToUnits(coin.DEFAULT_FEE);
  let suggestedFeeUnits = defaultFeeUnits;

  if (coin.NAME === "digibyte") {
    const opReturnHex = getResolvedOpReturnHexForFee();
    const computedFeeUnits = coin.getRequiredFeeUnits(defaultFeeUnits, {
      opReturnHex: opReturnHex,
      extraRecipientCount: getRecipientDraftCountForFee(),
      hasIpfsField: Boolean(elems.ipfsField && elems.ipfsField.value.trim())
    });

    if (Number.isFinite(computedFeeUnits) && computedFeeUnits > 0) {
      suggestedFeeUnits = Math.max(defaultFeeUnits, Number(computedFeeUnits));
    }
  }

  const suggestedFeeValue = coin.unitsToCoin(suggestedFeeUnits).toFixed(8);
  const shouldUpdateInput =
    Boolean(force) ||
    elems.feeRvn.value === "" ||
    elems.feeRvn.value === state.lastSuggestedFeeValue;

  state.lastSuggestedFeeValue = suggestedFeeValue;

  if (shouldUpdateInput) {
    elems.feeRvn.value = suggestedFeeValue;
  }

  updateRecipientCostPreview();
}

function setSuggestedFeeValue(force) {
  const coin = getCoin();
  const defaultFeeUnits = coin.coinToUnits(coin.DEFAULT_FEE);
  const opReturnHex = getResolvedOpReturnHexForFee();
  let suggestedFeeUnits = defaultFeeUnits;

  if (typeof coin.getRequiredFeeUnits === "function") {
    const computedFeeUnits = coin.getRequiredFeeUnits(defaultFeeUnits, {
      opReturnHex: opReturnHex,
      extraRecipientCount: getRecipientDraftCountForFee(),
      hasIpfsField: Boolean(elems.ipfsField && elems.ipfsField.value.trim())
    });

    if (Number.isFinite(computedFeeUnits) && computedFeeUnits > 0) {
      suggestedFeeUnits = Math.max(defaultFeeUnits, Number(computedFeeUnits));
    }
  }

  const suggestedFeeValue = coin.unitsToCoin(suggestedFeeUnits).toFixed(8);
  const shouldUpdateInput =
    Boolean(force) ||
    elems.feeRvn.value === "" ||
    elems.feeRvn.value === state.lastSuggestedFeeValue;

  state.lastSuggestedFeeValue = suggestedFeeValue;

  if (shouldUpdateInput) {
    elems.feeRvn.value = suggestedFeeValue;
  }

  updateRecipientCostPreview();
}

function clearOutputs() {
    stopReceiveMonitor();
    state.account = null;
    state.utxos = null;
    state.vin = null;
    state.vout = null;
    state.buildPayload = null;
    state.rawHex = "";
    state.decodedUnsigned = null;
    state.signedHex = "";
    state.decodedSigned = null;
    state.sendPayload = null;
    state.sendResult = null;

    setInputValue(elems.senderAddress, "");
    setInputValue(elems.utxoCount, "");
    setInputValue(elems.spendTotalRvn, "");
    setInputValue(elems.changeRvn, "");
    updateRecipientCostPreview();

    render();
  }

  function renderJsonBlock(elem, value) {
    if (value === null || value === undefined || value === "") {
      elem.textContent = "";
      return;
    }

    elem.innerHTML = formatJsonSyntax(value);
  }

  function renderHexBlock(elem, value) {
    elem.textContent = value || "";
  }

  function setManualTextareaValue(elem, value) {
    if (!elem) {
      return;
    }

    if (value === null || value === undefined || value === "") {
      elem.value = "";
      return;
    }

    if (typeof value === "string") {
      elem.value = value;
      return;
    }

    elem.value = JSON.stringify(value, null, 2);
  }

  function setManualJsonValue(elem, value) {
    setManualTextareaValue(elem, value);
  }

  function setManualHexValue(elem, value) {
    setManualTextareaValue(elem, value || "");
  }

  function compactJson(value) {
    return JSON.stringify(value === undefined ? null : value);
  }

  function shellSingleQuote(value) {
    return "'" + String(value || "").replace(/'/g, "'\\''") + "'";
  }

  function textAreaValue(elem) {
    return elem && elem.value ? elem.value.trim() : "";
  }

  function getManualWorkspace() {
    return {
      version: APP_VERSION,
      savedAt: new Date().toISOString(),
      currency: elems.currency ? elems.currency.value : "",
      rpcUrl: elems.rpcUrl ? elems.rpcUrl.value : "",
      explorerUrl: elems.explorerUrl ? elems.explorerUrl.value : "",
      fee: elems.feeRvn ? elems.feeRvn.value : "",
      senderWifSaved: false,
      note: "WIF is intentionally not saved in manual Send drafts.",
      manualUtxoJson: elems.manualUtxoJson ? elems.manualUtxoJson.value : "",
      manualVinJson: elems.manualVinJson ? elems.manualVinJson.value : "",
      manualVoutJson: elems.manualVoutJson ? elems.manualVoutJson.value : "",
      manualRawHex: elems.manualRawHex ? elems.manualRawHex.value : "",
      manualSignedHex: elems.manualSignedHex ? elems.manualSignedHex.value : "",
      manualRpcCommands: elems.manualRpcCommands ? elems.manualRpcCommands.value : "",
      manualScratchJson: elems.manualScratchJson ? elems.manualScratchJson.value : ""
    };
  }

  function setManualWorkspace(workspace) {
    const data = workspace && typeof workspace === "object" ? workspace : {};

    if (data.currency) setCurrencyValue(data.currency);
    if (elems.rpcUrl && data.rpcUrl !== undefined) elems.rpcUrl.value = data.rpcUrl || "";
    if (elems.explorerUrl && data.explorerUrl !== undefined) elems.explorerUrl.value = data.explorerUrl || "";
    if (elems.feeRvn && data.fee !== undefined) elems.feeRvn.value = data.fee || "";
    if (elems.manualUtxoJson) elems.manualUtxoJson.value = data.manualUtxoJson || "";
    if (elems.manualVinJson) elems.manualVinJson.value = data.manualVinJson || "";
    if (elems.manualVoutJson) elems.manualVoutJson.value = data.manualVoutJson || "";
    if (elems.manualRawHex) elems.manualRawHex.value = data.manualRawHex || "";
    if (elems.manualSignedHex) elems.manualSignedHex.value = data.manualSignedHex || "";
    if (elems.manualRpcCommands) elems.manualRpcCommands.value = data.manualRpcCommands || "";
    if (elems.manualScratchJson) elems.manualScratchJson.value = data.manualScratchJson || "";
    if (elems.confirmManualBroadcast) elems.confirmManualBroadcast.checked = false;

    updateRecipientCostPreview();
  }

  function saveManualDraft() {
    const workspace = getManualWorkspace();
    window.localStorage.setItem(MANUAL_DRAFT_STORAGE_KEY, JSON.stringify(workspace));
    setStatusMessage("Saved manual Etch draft to localStorage. WIF was not saved.", false);
  }

  function restoreManualDraft() {
    const text = window.localStorage.getItem(MANUAL_DRAFT_STORAGE_KEY);
    if (!text) throw new Error("No saved manual Etch draft found in localStorage.");
    setManualWorkspace(JSON.parse(text));
    setStatusMessage("Restored manual Etch draft from localStorage. WIF was not restored.", false);
  }

  function clearManualEditors() {
    [
      elems.manualUtxoJson,
      elems.manualVinJson,
      elems.manualVoutJson,
      elems.manualRawHex,
      elems.manualSignedHex,
      elems.manualRpcCommands,
      elems.manualScratchJson
    ].forEach(function clearManualEditor(elem) {
      if (elem) elem.value = "";
    });
    if (elems.confirmManualBroadcast) elems.confirmManualBroadcast.checked = false;
    setStatusMessage("Cleared manual Etch pipeline boxes.", false);
  }

  function validateVinJson(vin) {
    if (!Array.isArray(vin) || vin.length === 0) {
      throw new Error("VIN JSON must be a non-empty array.");
    }

    vin.forEach(function validateVinRow(row, index) {
      if (!row || typeof row !== "object") {
        throw new Error("VIN row " + index + " must be an object.");
      }
      if (!/^[0-9a-f]{64}$/i.test(String(row.txid || ""))) {
        throw new Error("VIN row " + index + " has an invalid txid.");
      }
      if (!Number.isInteger(Number(row.vout)) || Number(row.vout) < 0) {
        throw new Error("VIN row " + index + " has an invalid vout.");
      }
    });
  }

  function validateVoutJson(vout) {
    if (!vout || typeof vout !== "object" || Array.isArray(vout)) {
      throw new Error("VOUT JSON must be an object mapping address/data/ipfs keys to values.");
    }

    const keys = Object.keys(vout);
    if (!keys.length) {
      throw new Error("VOUT JSON must contain at least one output.");
    }

    keys.forEach(function validateVoutKey(key) {
      const value = vout[key];
      if (key === "data") {
        const hex = normalizeHex(String(value || ""));
        if (hex && (!isHex(hex) || hex.length % 2 !== 0)) {
          throw new Error("VOUT data field must be even-length hex.");
        }
        return;
      }
      if (key === "ipfs") {
        if (!String(value || "").trim()) {
          throw new Error("VOUT ipfs field cannot be empty.");
        }
        return;
      }
      if (!String(key || "").trim()) {
        throw new Error("VOUT contains an empty output key.");
      }
      if (!Number.isFinite(Number(value)) || Number(value) <= 0) {
        throw new Error("VOUT amount for " + key + " must be greater than zero.");
      }
    });
  }

  function buildRpcCommandText() {
    let vin = null;
    let vout = null;
    const rawHex = textAreaValue(elems.manualRawHex);
    const signedHex = textAreaValue(elems.manualSignedHex);
    const lines = [];

    if (elems.manualVinJson && elems.manualVinJson.value.trim()) {
      vin = parseManualJsonTextarea(elems.manualVinJson, "VIN JSON");
      validateVinJson(vin);
    }

    if (elems.manualVoutJson && elems.manualVoutJson.value.trim()) {
      vout = parseManualJsonTextarea(elems.manualVoutJson, "VOUT JSON");
      validateVoutJson(vout);
    }

    lines.push("# Chisel Etch manual pipeline");
    lines.push("# Currency: " + getCoin().DISPLAY_NAME);
    lines.push("# WIF is intentionally redacted. Replace <WIF> only in a trusted shell.");

    if (vin && vout) {
      lines.push("createrawtransaction " + shellSingleQuote(compactJson(vin)) + " " + shellSingleQuote(compactJson(vout)));
    } else {
      lines.push("# createrawtransaction requires VIN JSON and VOUT JSON");
    }

    if (rawHex) {
      lines.push("signrawtransactionwithkey " + shellSingleQuote(rawHex) + " '[\"<WIF>\"]'");
    } else {
      lines.push("# signrawtransactionwithkey requires unsigned raw hex");
    }

    if (signedHex) {
      lines.push("sendrawtransaction " + shellSingleQuote(signedHex));
    } else {
      lines.push("# sendrawtransaction requires signed raw hex");
    }

    return lines.join("\n");
  }

  function exportRpcCommandsToManualBox() {
    const text = buildRpcCommandText();
    if (elems.manualRpcCommands) elems.manualRpcCommands.value = text;
    setStatusMessage("Exported RPC-style commands from the current manual Etch boxes.", false);
    return text;
  }

  function populateEtchFixtureSelect() {
    if (!elems.etchFixtureSelect) return;
    const fixtures = window.CHISEL_ETCH_FIXTURES || {};
    Object.keys(fixtures).forEach(function addFixtureOption(key) {
      const fixture = fixtures[key];
      const option = document.createElement("option");
      option.value = key;
      option.textContent = fixture.label || key;
      elems.etchFixtureSelect.appendChild(option);
    });
  }

  function loadSelectedEtchFixture() {
    if (!elems.etchFixtureSelect || !elems.etchFixtureSelect.value) {
      throw new Error("Choose an Etch fixture first.");
    }

    const fixtures = window.CHISEL_ETCH_FIXTURES || {};
    const fixture = fixtures[elems.etchFixtureSelect.value];

    if (!fixture) {
      throw new Error("Unknown Etch fixture: " + elems.etchFixtureSelect.value);
    }

    if (fixture.currency) setCurrencyValue(fixture.currency);
    if (elems.rpcUrl && fixture.rpcUrl !== undefined) elems.rpcUrl.value = fixture.rpcUrl || "";
    if (elems.explorerUrl && fixture.explorerUrl !== undefined) elems.explorerUrl.value = fixture.explorerUrl || "";
    if (elems.feeRvn && fixture.fee !== undefined) elems.feeRvn.value = fixture.fee || "";
    if (elems.senderWif && fixture.senderWif !== undefined) elems.senderWif.value = fixture.senderWif || "";

    setManualJsonValue(elems.manualUtxoJson, fixture.utxos || []);
    setManualJsonValue(elems.manualVinJson, fixture.vin || []);
    setManualJsonValue(elems.manualVoutJson, fixture.vout || {});
    setManualHexValue(elems.manualRawHex, fixture.expectedRawHex || "");
    setManualHexValue(elems.manualSignedHex, fixture.expectedSignedHex || "");
    setManualJsonValue(elems.manualScratchJson, {
      fixture: elems.etchFixtureSelect.value,
      label: fixture.label || "",
      warning: fixture.warning || "",
      expectedRawHex: fixture.expectedRawHex || "",
      expectedSignedHex: fixture.expectedSignedHex || ""
    });
    exportRpcCommandsToManualBox();
    if (elems.confirmManualBroadcast) elems.confirmManualBroadcast.checked = false;
    updateRecipientCostPreview();
    setStatusMessage("Loaded send fixture: " + (fixture.label || elems.etchFixtureSelect.value) + ". Broadcast remains locked.", false);
  }

  function render() {
    const accountOnly = getCoin().ACCOUNT_ONLY === true;
    elems.sendButton.disabled = state.isLoading || accountOnly;
    elems.sendButton.title = accountOnly ? "Receiving and balance checks are available. Sending is a later phase." : "";
    const hasSenderAddress = Boolean(elems.senderAddress && elems.senderAddress.value.trim());
    const hasSenderWif = Boolean(elems.senderWif && elems.senderWif.value.trim());
    const identity=publicSendIdentity();
    const identityState=document.getElementById("sendIdentityState");
    if(identityState)identityState.textContent=identity?(identity.unlocked?"Signing key loaded locally.":"Public identity only. Unlock matching key to sign."):"No signing identity loaded.";
    if((identity&&!hasSenderWif)||(state.indexedSend&&!identity?.unlocked))elems.sendButton.disabled=true;
    if (elems.saveCredentialButton) {
      elems.saveCredentialButton.disabled = state.isLoading || !hasSenderAddress || !hasSenderWif;
    }
    if (elems.showSenderAddressQrButton) {
      elems.showSenderAddressQrButton.disabled = state.isLoading || !hasSenderAddress;
    }
    if (elems.searchSenderAddressButton) {
      elems.searchSenderAddressButton.disabled = state.isLoading || !hasSenderAddress || accountOnly;
      elems.searchSenderAddressButton.title = accountOnly ? "Address-stream indexing for this network is a later phase." : "";
    }
    if (elems.checkFundsButton) {
      elems.checkFundsButton.disabled = state.isLoading || !hasSenderAddress || state.receiveWatchBusy;
    }
    [
      elems.prepareDraftButton,
      elems.utxoToVinButton,
      elems.createRawButton,
      elems.signRawButton,
      elems.sendRawButton,
      elems.loadManualFromReviewButton,
      elems.loadEtchFixtureButton,
      elems.saveManualDraftButton,
      elems.restoreManualDraftButton,
      elems.clearManualDraftButton,
      elems.exportRpcCommandsButton
    ].forEach(function toggleManualButton(button) {
      if (button) {
        button.disabled = state.isLoading || accountOnly;
      }
    });
    elems.status.textContent = state.status;
    elems.status.className = state.isError ? "error" : "";

    renderJsonBlock(elems.accountJson, state.account);
    renderJsonBlock(elems.utxoJson, state.utxos);
    renderJsonBlock(elems.vinJson, state.vin);
    renderJsonBlock(elems.voutJson, state.vout);
    renderJsonBlock(elems.buildPayloadJson, state.buildPayload);
    renderHexBlock(elems.rawHex, state.rawHex);
    renderJsonBlock(elems.decodedUnsignedJson, state.decodedUnsigned);
    renderHexBlock(elems.signedHex, state.signedHex);
    renderJsonBlock(elems.decodedSignedJson, state.decodedSigned);
    renderJsonBlock(elems.sendPayloadJson, state.sendPayload);
    renderJsonBlock(elems.sendResultJson, state.sendResult);
  }

  function setReceiveMonitorStatus(message,className) {
    if (!elems.receiveMonitorStatus) return;
    elems.receiveMonitorStatus.textContent = message;
    elems.receiveMonitorStatus.className = "receiveMonitorStatus" + (className ? " " + className : "");
  }

  function stopReceiveMonitor() {
    state.receiveWatchGeneration = (state.receiveWatchGeneration || 0) + 1;
    if (state.receiveWatchTimer) {
      clearInterval(state.receiveWatchTimer);
      state.receiveWatchTimer = null;
    }
    state.receiveWatchBusy = false;
    state.receiveWatchAddress = "";
    state.receiveWatchCurrency = "";
    state.receiveWatchHadZero = false;
    state.receiveWatchAlerted = false;
    if (elems.receiveMonitorStatus) {
      setReceiveMonitorStatus("Load a key to watch this address.","");
    }
  }

  function alertFundsArrived(coin,balance,address) {
    const message = balance.toFixed(8) + " " + coin.TICKER + " arrived at " + address;
    setReceiveMonitorStatus("FUNDS ARRIVED • " + balance.toFixed(8) + " " + coin.TICKER,"funded");
    if (document.visibilityState === "visible") {
      try { window.alert(message); } catch (error) {}
    } else if ("Notification" in window && Notification.permission === "granted") {
      try { new Notification("Chisel: funds arrived",{body:message}); } catch (error) {}
    }
  }

  async function checkSenderFunds(options) {
    const opts = options || {};
    const address = elems.senderAddress ? elems.senderAddress.value.trim() : "";
    if (!address || state.receiveWatchBusy) return null;

    const coin = getCoin();
    if (!coin || (typeof coin.getAddressUtxos !== "function" && typeof coin.getAddressBalance !== "function")) {
      setReceiveMonitorStatus("This chain does not expose an address-balance source.","error");
      return null;
    }

    const values = getTransportValues();
    const watchKey = coin.NAME + "|" + address;
    const generation = state.receiveWatchGeneration || 0;
    const stillCurrent = function () {
      return generation === (state.receiveWatchGeneration || 0) && getCoin().NAME === coin.NAME && elems.senderAddress.value.trim() === address;
    };

    if (state.receiveWatchCurrency + "|" + state.receiveWatchAddress !== watchKey) {
      state.receiveWatchCurrency = coin.NAME;
      state.receiveWatchAddress = address;
      state.receiveWatchHadZero = false;
      state.receiveWatchAlerted = false;
    }

    state.receiveWatchBusy = true;
    render();
    setReceiveMonitorStatus("Checking " + coin.TICKER + " address…","");

    try {
      validateTransportValues(coin,values);
      const client = await makeClientForValues(coin,values);
      const balanceReport = typeof coin.getAddressBalance === "function" ? await coin.getAddressBalance(client,values,address) : null;
      const rawUtxos = balanceReport ? [] : await coin.getAddressUtxos(client,values,address);
      if (!stillCurrent()) return null;
      const utxos = (rawUtxos || []).map(CHISEL.normalizeUTXO);
      const totalUnits = balanceReport ? balanceReport.totalSats : CHISEL.sumUtxoSatoshis(utxos);
      const balance = coin.unitsToCoin(totalUnits);
      window.dispatchEvent(new CustomEvent("chisel:balance", { detail:{ currency:coin.NAME, address:address,
        amount:balance.toFixed(8), ticker:coin.TICKER, network:coin.NETWORK || "" } }));

      setUtxoData(utxos);

      if (totalUnits > 0) {
        if (state.receiveWatchHadZero && !state.receiveWatchAlerted && opts.allowArrivalAlert !== false) {
          state.receiveWatchAlerted = true;
          alertFundsArrived(coin,balance,address);
        } else {
          setReceiveMonitorStatus(balance.toFixed(8) + " " + coin.TICKER + " available" + (balanceReport ? " • confirmed " + coin.unitsToCoin(balanceReport.confirmedSats).toFixed(8) + " • pending change " + coin.unitsToCoin(balanceReport.unconfirmedSats).toFixed(8) : " • " + utxos.length + " UTXO" + (utxos.length === 1 ? "" : "s")),"funded");
        }

      } else {
        state.receiveWatchHadZero = true;
        setReceiveMonitorStatus("0 " + coin.TICKER + " • watching for incoming funds","waiting");
      }

      return {coin:coin,address:address,utxos:utxos,totalUnits:totalUnits,balance:balance};
    } catch (error) {
      if (stillCurrent()) setReceiveMonitorStatus("Balance check failed: " + (error.message || String(error)),"error");
      return null;
    } finally {
      if (stillCurrent()) { state.receiveWatchBusy = false; render(); }
    }
  }

  // Read-only balance lookup for the account shown in the header. No signing or broadcasting.
  window.CHISEL_LOOKUP_BALANCE = async function (currencyKey, address) {
    if (currencyKey === "evm" || currencyKey === "polygon") {
      if (!window.ethers || !window.CHISEL_EVM_LOCAL || !window.ethers.isAddress(address)) throw new Error("Polygon balance provider or address unavailable");
      const reader = window.CHISEL_EVM_LOCAL.createLocalWallet(window.ethers);
      const amount = await reader.request({method:"eth_getBalance",params:[address,"latest"]});
      return {amount:window.ethers.formatEther(BigInt(amount)),ticker:"POL",chain:137,network:"polygon-mainnet"};
    }
    const coin = CHISEL.getCoin(currencyKey);
    if (!coin || (typeof coin.getAddressUtxos !== "function" && typeof coin.getAddressBalance !== "function")) throw new Error("Balance provider unavailable");
    if (!address || address.length < 24) throw new Error("No complete public address");
    const values = { rpcUrl: coin.DEFAULT_RPC_URL || "", explorerUrl: coin.DEFAULT_EXPLORER_URL || "" };
    validateTransportValues(coin,values);
    const client = await makeClientForValues(coin,values);
    if (typeof coin.getAddressBalance === "function") {
      const report = await coin.getAddressBalance(client,values,address);
      return { amount:coin.unitsToCoin(report.totalSats).toFixed(8), ticker:coin.TICKER,
        chain:coin.CHAIN, network:coin.NETWORK, confirmedSats:report.confirmedSats, unconfirmedSats:report.unconfirmedSats };
    }
    const raw = await coin.getAddressUtxos(client,values,address);
    const utxos = (raw || []).map(CHISEL.normalizeUTXO);
    return {amount:coin.unitsToCoin(CHISEL.sumUtxoSatoshis(utxos)).toFixed(8),ticker:coin.TICKER,utxoCount:utxos.length};
  };
  window.dispatchEvent(new Event("chisel:balance-api-ready"));

  function startReceiveMonitor() {
    const address = elems.senderAddress ? elems.senderAddress.value.trim() : "";
    if (!address) {
      stopReceiveMonitor();
      return;
    }

    stopReceiveMonitor();

    state.receiveWatchAddress = address;
    state.receiveWatchCurrency = getCoin().NAME;
    state.receiveWatchHadZero = false;
    state.receiveWatchAlerted = false;
    const generation = state.receiveWatchGeneration;

    checkSenderFunds({allowArrivalAlert:false}).then(function (result) {
      if (state.receiveWatchGeneration !== generation) return;
      state.receiveWatchTimer = setInterval(function () {
        if (document.visibilityState === "hidden") return;
        checkSenderFunds({allowArrivalAlert:true});
      },15000);
    });
  }

  //
  // Validators
  //
  function validateBuildSignSendValues(coin, values) {
    if (coin.CAN_SEND === false) throw new Error("This network currently supports receiving and balance checks. Sending is a later phase.");
    if (!values.senderWif) {
      throw new Error("Sender WIF is required.");
    }

    if (!values.rpcUrl && !coin.USES_THIRD_PARTY_PROVIDERS) {
      throw new Error("RPC URL is required.");
    }

    if (coin.REQUIRES_EXPLORER && !values.explorerUrl) {
      throw new Error("Explorer URL is required for " + coin.DISPLAY_NAME + ".");
    }

    if (values.ipfsField && !coin.SUPPORTS_IPFS_FIELD) {
      throw new Error("IPFS field is not enabled for " + coin.DISPLAY_NAME + ".");
    }

    if (values.feeUnits <= 0) {
      throw new Error("Fee must be greater than zero.");
    }
  }

  //
  // Flow
  //
//

function setFeeValue(feeValue) {
  elems.feeRvn.value = feeValue;
  elems.feeRvn.dispatchEvent(new Event("input", { bubbles: true }));
  elems.feeRvn.dispatchEvent(new Event("change", { bubbles: true }));
}

function getMinimumRequiredFeeUnits(coin, values) {
  const defaultFeeUnits = coin.coinToUnits(coin.DEFAULT_FEE);

  if (typeof coin.getRequiredFeeUnits !== "function") {
    return defaultFeeUnits;
  }

  const requiredFeeUnits = coin.getRequiredFeeUnits(defaultFeeUnits, values);

  if (!Number.isFinite(requiredFeeUnits) || requiredFeeUnits <= 0) {
    return defaultFeeUnits;
  }

  return Math.max(defaultFeeUnits, Number(requiredFeeUnits));
}


  async function prepareTransactionDraftFromForm() {
    const coin = getCoin();
    const values = getFormValues();

    validateBuildSignSendValues(coin, values);

    const client = await makeClientForValues(coin, values);
    const minimumRequiredFeeUnits = getMinimumRequiredFeeUnits(coin, values);
    let requiredFeeUnits = Math.max(values.feeUnits, minimumRequiredFeeUnits);

    setStatusMessage("Deriving " + coin.TICKER + " account from WIF...", false);
    const imported = await CHISEL.keys.accountFromKey(values.senderWif, coin);
    values.senderWif = imported.wif;
    const account = imported.account;
    assertSendAccount(coin,account);

    setAccountData({
      currency: coin.NAME,
      ticker: coin.TICKER,
      network: account.network,
      compressed: account.compressed,
      address: account.address,
      compressedAddress: account.compressedAddress,
      uncompressedAddress: account.uncompressedAddress,
      privateKeyHex: account.privateKeyHex
    });

    setStatusMessage("Fetching UTXOs for " + account.address + (coin.USES_THIRD_PARTY_PROVIDERS ? " via providers..." : "..."), false);
    logSafeSendStage("utxo-request", "info");
    const rawUtxos = await coin.getAddressUtxos(client, values, account.address);
    let utxos = rawUtxos.map(CHISEL.normalizeUTXO);
    setUtxoData(utxos);
    rejectRecipientsUsingChangeAddress(values.recipients, account.address);

    if (utxos.length === 0) {
      throw new Error("No UTXOs found for the derived address.");
    }

    const loadRaw = makePreviousTransactionLoader(coin, client, values);
    const expectedScript = await CHISEL.buildP2pkhLockScript(account.privateKeyHex, account.compressed);
    const baseFee = coin.coinToUnits(coin.DEFAULT_FEE);
    setStatusMessage("Verifying input values against previous transaction bytes...", false);
    const selection = await CHISEL.transactionSafety.selectInputs(utxos, {
      loadRaw: loadRaw, expectedScript: expectedScript, recipientUnits: sumRecipientUnits(values.recipients),
      allowExactSweep: coin.NAME === "bitcoin",
      feeForInputs: function (count) { return Math.max(values.feeUnits, getMinimumRequiredFeeUnits(coin, Object.assign({}, values, { inputCount: count }))); },
      limitForFee: function (fee, count) { return CHISEL.transactionSafety.feeLimit(baseFee, getMinimumRequiredFeeUnits(coin, Object.assign({}, values, { inputCount: count }))); }
    });
    utxos = selection.utxos;
    requiredFeeUnits = selection.feeUnits;
    values.inputCount = utxos.length;
    setUtxoData(utxos);
    const vin = CHISEL.buildVin(utxos);
    setVinData(vin);
    const totalUnits = selection.totalUnits;
    const recipientTotalUnits = sumRecipientUnits(values.recipients);
    const changeUnits = totalUnits - recipientTotalUnits - requiredFeeUnits;

    setChangeData(changeUnits);

    const vout = buildSendBackVout(account.address, changeUnits, values.opReturnHex, values.ipfsField, values.recipients);
    setVoutData(vout);

    setBuildPayloadData({
      method: "createrawtransaction",
      currency: coin.NAME,
      params: [vin, vout],
      requestedFeeUnits: values.feeUnits,
      minimumRequiredFeeUnits: minimumRequiredFeeUnits,
      appliedFeeUnits: requiredFeeUnits,
      ipfsField: values.ipfsField,
      hasIpfsField: values.hasIpfsField,
      recipientTotalUnits: recipientTotalUnits,
      recipientTotal: coin.unitsToCoin(recipientTotalUnits),
      recipients: values.recipients
    });

    return {
      coin: coin,
      values: values,
      client: client,
      account: account,
      utxos: utxos,
      vin: vin,
      vout: vout,
      requiredFeeUnits: requiredFeeUnits,
      loadRaw: loadRaw,
      rawHex: null,
      signedHex: null
    };
  }

  async function createRawFromContext(context) {
    setStatusMessage(context.coin.USES_THIRD_PARTY_PROVIDERS ? "Creating raw transaction locally..." : "Creating raw transaction...", false);
    const rawHex = await context.coin.createRawTransaction(context.client, context.values, context.vin, context.vout);
    setRawHexData(rawHex);

    setStatusMessage(context.coin.USES_THIRD_PARTY_PROVIDERS ? "Decoding unsigned raw transaction locally..." : "Decoding unsigned raw transaction...", false);
    const decodedUnsigned = await context.coin.decodeRawTransaction(context.client, context.values, rawHex);
    setDecodedUnsignedData(decodedUnsigned);

    context.rawHex = rawHex;

    return context;
  }

  async function buildTransactionContext() {
    const context = await prepareTransactionDraftFromForm();
    await createRawFromContext(context);
    return context;
  }

  function makePreviousTransactionLoader(coin, client, values) {
    const cache = new Map();
    return function loadRaw(txid) {
      if (typeof coin.getRawTransaction !== "function") throw new Error("This coin has no previous-transaction verification adapter.");
      if (!cache.has(txid)) cache.set(txid, coin.getRawTransaction(client, values, txid));
      return cache.get(txid);
    };
  }

  async function auditTransactionContext(context, rawHex, manual) {
    const coin = context.coin;
    const decoded = CHISEL.parseRawTransactionDetailed(rawHex);
    const values = Object.assign({}, context.values, { inputCount: decoded.vinCount });
    const minimum = getMinimumRequiredFeeUnits(coin, values);
    if (!context.loadRaw) context.loadRaw = makePreviousTransactionLoader(coin, context.client, context.values);
    return CHISEL.transactionSafety.audit(rawHex, {
      coin: coin, loadRaw: context.loadRaw,
      expectedScript: context.account ? await CHISEL.buildP2pkhLockScript(context.account.privateKeyHex, context.account.compressed) : null,
      vin: manual ? null : context.vin, vout: manual ? null : context.vout,
      expectedFee: manual ? undefined : context.requiredFeeUnits,
      feeLimit: CHISEL.transactionSafety.feeLimit(coin.coinToUnits(coin.DEFAULT_FEE), minimum)
    });
  }

  async function reviewTransactionContext(context, rawHex, manual, action) {
    const review = await auditTransactionContext(context, rawHex, manual);
    const coin = context.coin, amount = function (units) { return coin.unitsToCoin(units).toFixed(8) + " " + coin.TICKER; };
    const lines = [coin.DISPLAY_NAME + " • " + (context.account ? context.account.network : "selected network"),
      review.inputCount + " verified input(s): " + amount(review.inputUnits), "", "Outputs:"];
    for (const output of review.outputs) {
      let destination = output.address;
      if (!destination && output.type === "p2pkh") destination = await CHISEL.base58CheckEncode(CHISEL.concatBytes(new Uint8Array([coin.P2PKH_PREFIX]), CHISEL.hexToUint8Array(output.script.slice(6, 46))));
      lines.push(amount(output.valueUnits) + " → " + (destination || output.type + " " + output.script));
      if (context.account && destination === context.account.address) lines.push("  Return to your address");
    }
    lines.push("", "Network fee: " + amount(review.feeUnits), "Input values and fee verified from previous transaction bytes.");
    if (!await confirmTransactionReview(lines.join("\n"), action)) throw new Error("Transaction cancelled. Nothing was signed or broadcast by this step.");
    context.review = review;
    return review;
  }

  function confirmTransactionReview(text, action) {
    const dialog = document.createElement("dialog");
    if (typeof dialog.showModal !== "function") return Promise.resolve(window.confirm(text + "\n\n" + action + "?"));
    dialog.className = "transactionReviewDialog";
    dialog.setAttribute("aria-labelledby", "transactionReviewTitle");
    const title = document.createElement("h2"), details = document.createElement("pre"), actions = document.createElement("div"), cancel = document.createElement("button"), accept = document.createElement("button");
    title.id = "transactionReviewTitle";
    title.textContent = "Are you sure?";
    details.textContent = text;
    actions.className = "transactionReviewActions";
    cancel.className = "transactionReviewCancel";
    accept.className = "transactionReviewAccept";
    cancel.textContent = "Cancel"; accept.textContent = action;
    cancel.type = accept.type = "button";
    actions.append(cancel, accept);
    dialog.append(title, details, actions); document.body.appendChild(dialog);
    return new Promise(function (resolve) {
      function finish(accepted) { dialog.close(); dialog.remove(); resolve(accepted); }
      cancel.onclick = function () { finish(false); }; accept.onclick = function () { finish(true); };
      dialog.addEventListener("cancel", function (event) { event.preventDefault(); finish(false); }, { once: true });
      dialog.showModal(); cancel.focus();
    });
  }

  async function signTransactionContext(context) {
    if (!context.review) await reviewTransactionContext(context, context.rawHex, Boolean(context.manual), "Sign transaction");
    const signingInputs = context.vin.map(function mapSigningInput() {
      return {
        privateKeyHex: context.account.privateKeyHex,
        compressed: context.account.compressed
      };
    });

    setStatusMessage("Signing raw transaction locally...", false);
    const signedHex = await context.coin.signRawTransaction(context.rawHex, signingInputs);
    setSignedHexData(signedHex);

    setStatusMessage(context.coin.USES_THIRD_PARTY_PROVIDERS ? "Decoding signed raw transaction locally..." : "Decoding signed raw transaction...", false);
    await auditTransactionContext(context, signedHex, Boolean(context.manual));
    const decodedSigned = await context.coin.decodeRawTransaction(context.client, context.values, signedHex);
    setDecodedSignedData(decodedSigned);

    setSendPayloadData({
      method: "sendrawtransaction",
      currency: context.coin.NAME,
      params: [signedHex]
    });

    context.signedHex = signedHex;

    return context;
  }

  async function sendTransactionContext(context) {
    if (!context.review) await reviewTransactionContext(context, context.signedHex, Boolean(context.manual), "Broadcast signed transaction");
    await auditTransactionContext(context, context.signedHex, Boolean(context.manual));
    const display = window.CHISEL_RECORD_PREVIEW
      ? window.CHISEL_RECORD_PREVIEW.capture(context.values.opReturnHex) : null;
    setStatusMessage(context.coin.USES_THIRD_PARTY_PROVIDERS ? "Broadcasting signed transaction through providers..." : "Broadcasting signed transaction...", false);
    logSafeSendStage("broadcast-start", "info");
    let sendResult;
    try {
      sendResult = await context.coin.sendRawTransaction(context.client, context.values, context.signedHex);
      logSafeSendStage("broadcast-ok", "info");
    } catch (error) {
      logSafeSendStage("broadcast-error", "error");
      throw error;
    }
    lastSentTransactionId = "";
    setSendResultData(sendResult);

    // Clear the submitted text so the completed send cannot remain staged for
    // an accidental second broadcast. Keep the preview captured above.
    [elems.opReturnAscii, elems.opReturnHex, elems.ipfsField].forEach(function clearSentField(field) {
      if (!field) return;
      field.value = "";
      field.dispatchEvent(new Event("input", {bubbles: true}));
      field.dispatchEvent(new Event("change", {bubbles: true}));
    });

    if (window.CHISEL_PUBLICATION) {
      try {
        // Bound reader receives public transport settings only. The watcher
        // never retains the signing context or its account/private key.
        const transport = {rpcUrl: context.values.rpcUrl, explorerUrl: context.values.explorerUrl};
        const publication = await window.CHISEL_PUBLICATION.publish({coin: context.coin.NAME, signedHex: context.signedHex,
          feeUnits: context.review.feeUnits, display: display},
          context.coin.getRawTransaction.bind(context.coin, context.client, transport));
        if (publication) updateSendConfirmation(publication.txid, publication.ledgerState === "seen");
      } catch (error) {
        if (window.chiselActivity) window.chiselActivity("Portal", "Broadcast succeeded; local receipt could not be displayed", "error");
        console.warn("Broadcast succeeded; Portal receipt unavailable:", error);
      }
    }
    setGuiMode("portal");

    return context;
  }

  async function resolveExistingVideoFromSend() {
    const text = String(elems.opReturnAscii && elems.opReturnAscii.value || "").trim();
    if (!/^https?:\/\/(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\//i.test(text)) return null;
    const portal = window.CHISEL_PORTAL;
    return portal && typeof portal.resolveSharedYoutube === "function"
      ? portal.resolveSharedYoutube(text) : null;
  }

  // Shared standard-send boundary. Specialized artifact presentations should
  // enter here after preparing a draft, not duplicate the approval/signing flow.
  // The reviewed context and wallet operations remain private to Chisel.
  async function completeStandardSend(context) {
    await reviewTransactionContext(context, context.rawHex, false, "Sign & broadcast");
    if (window.chiselActivity) window.chiselActivity("Send", "Signing locally");
    await signTransactionContext(context);
    if (window.chiselActivity) window.chiselActivity("Send", "Broadcasting signed transaction");
    await sendTransactionContext(context);
    setStatusMessage(STATUS_DONE, false);

    return context;
  }

  async function runBuildSignDecodeSend() {
    // Never build, sign or broadcast a duplicate video from the ordinary UI.
    const existingVideo = await resolveExistingVideoFromSend();
    if (existingVideo) return null;
    if (window.chiselActivity) window.chiselActivity("Send", "Building transaction");
    const context = await buildTransactionContext();
    return completeStandardSend(context);
  }

  function loadManualEditorsFromState() {
    setManualJsonValue(elems.manualUtxoJson, state.utxos);
    setManualJsonValue(elems.manualVinJson, state.vin);
    setManualJsonValue(elems.manualVoutJson, state.vout);
    setManualHexValue(elems.manualRawHex, state.rawHex);
    setManualHexValue(elems.manualSignedHex, state.signedHex);
    setManualJsonValue(elems.manualScratchJson, state.buildPayload || state.sendPayload || null);
    try { exportRpcCommandsToManualBox(); } catch (error) {}
  }

  async function prepareManualDraftFromForm() {
    const context = await prepareTransactionDraftFromForm();
    state.manualContext = context;
    loadManualEditorsFromState();
    setStatusMessage("Prepared VIN and VOUT. You can edit the JSON before creating raw hex.", false);
    return context;
  }

  function normalizeManualUtxoPayload(payload) {
    if (Array.isArray(payload)) {
      return payload;
    }

    if (payload && Array.isArray(payload.utxos)) {
      return payload.utxos;
    }

    if (payload && Array.isArray(payload.unspent_outputs)) {
      return payload.unspent_outputs;
    }

    if (payload && Array.isArray(payload.vin) && payload.vin.every(function hasTxid(row) { return row && row.txid; })) {
      return payload.vin;
    }

    throw new Error("UTXO JSON must be an array, {utxos:[...]}, {unspent_outputs:[...]}, or a tx-like object with vin.");
  }

  function buildVinFromManualUtxoJson() {
    const payload = parseManualJsonTextarea(elems.manualUtxoJson, "UTXO JSON");
    const utxos = normalizeManualUtxoPayload(payload).map(CHISEL.normalizeUTXO);
    const vin = CHISEL.buildVin(utxos);
    validateVinJson(vin);

    setUtxoData(utxos);
    setVinData(vin);
    setManualJsonValue(elems.manualVinJson, vin);
    try { exportRpcCommandsToManualBox(); } catch (error) {}
    setStatusMessage("Built VIN from pasted UTXO JSON.", false);

    return vin;
  }

  async function createRawFromManualJson() {
    const coin = getCoin();
    const values = getTransportValues();
    validateTransportValues(coin, values);

    const vin = parseManualJsonTextarea(elems.manualVinJson, "VIN JSON");
    const vout = parseManualJsonTextarea(elems.manualVoutJson, "VOUT JSON");
    validateVinJson(vin);
    validateVoutJson(vout);
    const client = await makeClientForValues(coin, values);
    const context = {
      coin: coin,
      values: values,
      client: client,
      account: state.account,
      utxos: state.utxos,
      vin: vin,
      vout: vout,
      rawHex: null,
      signedHex: null
    };

    setVinData(vin);
    setVoutData(vout);
    setBuildPayloadData({
      method: "createrawtransaction",
      currency: coin.NAME,
      source: "manual-json-editor",
      params: [vin, vout]
    });

    await createRawFromContext(context);
    state.manualContext = context;
    setManualHexValue(elems.manualRawHex, context.rawHex);
    exportRpcCommandsToManualBox();
    setStatusMessage("Created unsigned raw transaction from pasted JSON.", false);

    return context;
  }

  async function signRawFromManualHex() {
    const coin = getCoin();
    const values = getTransportValues();
    const rawHex = getManualHex(elems.manualRawHex, "Unsigned raw transaction hex");
    const vin = elems.manualVinJson && elems.manualVinJson.value.trim() ? parseManualJsonTextarea(elems.manualVinJson, "VIN JSON") : state.vin;

    if (!values.senderWif) {
      throw new Error("Sender WIF is required to sign raw hex. It is not required for SEND SIGNED RAW.");
    }

    validateVinJson(vin);

    validateTransportValues(coin, values);
    const client = await makeClientForValues(coin, values);

    setStatusMessage("Deriving signing account from WIF...", false);
    const imported = await CHISEL.keys.accountFromKey(values.senderWif, coin);
    values.senderWif = imported.wif;
    const account = imported.account;
    assertSendAccount(coin,account);
    setAccountData({
      currency: coin.NAME,
      ticker: coin.TICKER,
      network: account.network,
      compressed: account.compressed,
      address: account.address,
      compressedAddress: account.compressedAddress,
      uncompressedAddress: account.uncompressedAddress,
      privateKeyHex: account.privateKeyHex
    });

    const context = {
      manual: true,
      coin: coin,
      values: values,
      client: client,
      account: account,
      utxos: state.utxos,
      vin: vin,
      vout: state.vout,
      rawHex: rawHex,
      signedHex: null
    };

    setVinData(vin);
    setRawHexData(rawHex);
    await signTransactionContext(context);
    state.manualContext = context;
    setManualHexValue(elems.manualSignedHex, context.signedHex);
    exportRpcCommandsToManualBox();
    setStatusMessage("Signed raw transaction locally. Review the signed hex before sending.", false);

    return context;
  }

  async function sendSignedRawFromManualHex() {
    if (!elems.confirmManualBroadcast || !elems.confirmManualBroadcast.checked) {
      throw new Error("SEND SIGNED RAW is locked. Check the broadcast confirmation box after inspecting the signed hex.");
    }

    const coin = getCoin();
    const values = getTransportValues();
    validateTransportValues(coin, values);

    const signedHex = getManualHex(elems.manualSignedHex, "Signed raw transaction hex");
    const client = await makeClientForValues(coin, values);
    const context = {
      manual: true,
      coin: coin,
      values: values,
      client: client,
      account: null,
      utxos: state.utxos,
      vin: state.vin,
      vout: state.vout,
      rawHex: state.rawHex,
      signedHex: signedHex
    };

    setSignedHexData(signedHex);
    setSendPayloadData({
      method: "sendrawtransaction",
      currency: coin.NAME,
      source: "manual-signed-hex-editor",
      params: [signedHex]
    });
    await reviewTransactionContext(context, signedHex, true, "Broadcast signed transaction");
    await sendTransactionContext(context);
    state.manualContext = context;
    exportRpcCommandsToManualBox();
    setStatusMessage(STATUS_DONE, false);

    return context;
  }

  async function runManualStep(stepFn) {
    try {
      setLoadingState(true);
      await stepFn();
    } catch (error) {
      console.error(error);
      setStatusMessage(error.message || String(error), true);
    } finally {
      setLoadingState(false);
    }
  }

  //
  // DOM listeners
  //

async function onClickSendButton() {
  if (window.chiselActivity) window.chiselActivity("Send", "Send button pressed");
  try {
    clearOutputs();
    setLoadingState(true);
    await runBuildSignDecodeSend();
  } catch (error) {
    const errorMessage = error && error.message ? error.message : String(error);
    // Provider error text is untrusted. Never change a fee, rebuild, or re-sign here.
    if (/min relay fee|insufficient fee/i.test(errorMessage)) {
      setStatusMessage("Provider rejected the fee. Review and change it yourself before starting a new transaction. " + errorMessage, true);
      return;
    }

if (isTooLongMempoolChainError(errorMessage)) {
  setStatusMessage(
    "Broadcast rejected: too many unconfirmed ancestors. Wait for confirmation or use an older confirmed UTXO.",
    true
  );
  return;
}

if (isMempoolConflictChainError(errorMessage)) {
  setStatusMessage(
  "Transaction is still in memory pool. Wait for confirmation or use an older confirmed UTXO.",
     true
  );
return;
}


	  //
	  /////

    console.error(error);
    setStatusMessage(errorMessage, true);
  } finally {
    setLoadingState(false);
  }
}

  function onKeydownSenderWif(event) {
    if (event.key !== ENTER_KEY) {
      return;
    }

    event.preventDefault();
    onClickSendButton();
  }

  function onChangeCurrency() {
    if (elems.currency.value === "polygon") {
      elems.currency.value = state.lastUtxoCurrency || DEFAULT_CURRENCY_KEY;
      openPolygonSend();
      return;
    }
    document.body.dataset.sendNetwork = "utxo";
    const changed=state.lastUtxoCurrency!==elems.currency.value;
    state.lastUtxoCurrency = elems.currency.value || DEFAULT_CURRENCY_KEY;
    if(changed){
      state.expectedSendAccount=null;elems.senderWif.value="";
      clearRecipientRows();state.manualContext=null;
      lastSentTransactionId="";
      const receipt=document.getElementById("sendConfirmation");if(receipt)receipt.textContent="";
    }
    if (["polygon","send"].includes(document.body.dataset.mode)) setGuiMode("send");
    clearOutputs();
    setStatusMessage(STATUS_IDLE, false);
    setCurrencyForm();

    if (state.indexedSend) { syncIndexedSend(); return; }
    if (state.identityPrivateKeyHex) {
      applyIdentityToSelectedCurrency().then(function () {
        return deriveIdentityAccounts(state.identityPrivateKeyHex);
      }).catch(function (error) {
        console.error(error);
        setStatusMessage(error.message || String(error), true);
      });
    }
  }

function onInputOpReturnAscii() {
  setSuggestedFeeValue();
}

function onInputOpReturnHex() {
  setSuggestedFeeValue();
}

function onInputIpfsField() {
  setSuggestedFeeValue();
}

function onInputFee() {
  updateRecipientCostPreview();
}

function onClickAddRecipientButton() {
  addRecipientRow("", "");
}

function onClickAddSpendableButton() {
  try {
    addSpendableRecipientFromTool();
    setStatusMessage("Spendable output added.", false);
  } catch (error) {
    console.error(error);
    setStatusMessage(error.message || String(error), true);
  }
}

async function onClickAddUnspendableButton() {
  try {
    await addUnspendableRecipientFromTool();
    setStatusMessage("Unspendable burn/index output added.", false);
  } catch (error) {
    console.error(error);
    setStatusMessage(error.message || String(error), true);
  }
}

function onClickAddCommonAddressButton() {
  try {
    addCommonAddressFromTool();
    setStatusMessage("Suggested burn/index output added.", false);
  } catch (error) {
    console.error(error);
    setStatusMessage(error.message || String(error), true);
  }
}



  async function saveWalletCredential() {
    const address = elems.senderAddress ? elems.senderAddress.value.trim() : "";
    const wif = elems.senderWif ? elems.senderWif.value.trim() : "";
    const coin = getCoin();

    if (!address || !wif) {
      setStatusMessage("Derive an address and load its WIF before saving the credential.", true);
      return;
    }

    try {
      if (window.PasswordCredential && navigator.credentials && typeof navigator.credentials.store === "function") {
        const credential = new PasswordCredential({
          id: address,
          password: wif,
          name: (coin.DISPLAY_NAME || coin.NAME) + " " + address
        });

        await navigator.credentials.store(credential);
        setStatusMessage(
          "Sent " + (coin.TICKER || coin.NAME) + " credential to the browser password manager. Username: " + address,
          false
        );
        return;
      }

      setStatusMessage(
        "This browser does not expose direct password-manager storage to Chisel. The address/WIF fields are marked as username/password, so the browser can offer its normal save prompt after navigation or send.",
        false
      );
      elems.senderWif.focus();
    } catch (error) {
      setStatusMessage(
        "Password-manager save was not completed: " + (error.message || String(error)),
        true
      );
    }
  }

  //
  // GUI mode shell
  //
  const MODE_HINTS = {
    send: "Send mode is the write/sign workbench. Identity can already be loaded from Portal before you come here.",
    review: "Review mode exposes the transaction spine: account, UTXOs, VIN, VOUT, raw hex, signed hex, and broadcast result.",
    portal: "Portal is the home screen. Browse public ledger records, decode links, and select an artifact without signing in.",
    about: "About explains Chisel, its author, the trust model, and ways to participate.",
    examples: "Examples provides runnable experiments and self-tests, including Dark Star Z.",
    polygon: "Polygon mode brings the EVM contract reader, transaction importer, and wallet-reviewed writers into Chisel navigation.",
    tools: "Tools provides scanners, labels, importers, and support utilities."
  };

  function normalizeMode(value) {
    if (value === "origin" || value === "start") {
      return "about";
    }

    if (value === "broadcast" || value === "etch" || value === "send") {
      return "send";
    }

    if (value === "review" || value === "portal" || value === "about" || value === "examples" || value === "tools" || value === "polygon") {
      return value;
    }

    if (value === "decode") {
      return "tools";
    }

    return "portal";
  }

  function openPolygonSend(options) {
    document.body.dataset.sendNetwork = "polygon";
    stopReceiveMonitor();
    setGuiMode("send");
    if(state.indexedSend) syncIndexedSend(true);
    window.dispatchEvent(new CustomEvent("chisel:polygon-send", {detail: {
      ...(options||{}), ...(state.indexedSend?{expectedAddress:state.indexedSend.accounts.polygon.address}: {})
    }}));
  }

  function setGuiMode(mode) {
    const normalizedMode = normalizeMode(mode);
    const previousMode = document.body.dataset.mode;
    const appMenu = document.getElementById("appMenu");
    if (appMenu) appMenu.open = false;
    if (elems.currency) {
      // Keep the hidden UTXO form on a real coin so its render, QR, and
      // identity handlers cannot accidentally resolve Polygon as a UTXO plugin.
      if (elems.currency.value === "polygon") {
        elems.currency.value = state.lastUtxoCurrency || DEFAULT_CURRENCY_KEY;
      } else if (elems.currency.value && CHISEL.coins[elems.currency.value]) {
        state.lastUtxoCurrency = elems.currency.value;
      }
      const headerCurrency = document.querySelector("#headerCurrency");
      if (headerCurrency) headerCurrency.value = normalizedMode === "polygon" || (normalizedMode === "send" && document.body.dataset.sendNetwork === "polygon") ? "polygon" : elems.currency.value;
    }
    const buttons = Array.from(document.querySelectorAll("[data-mode-target]"));
    const modeHint = document.querySelector("#modeHint");

    document.body.dataset.mode = normalizedMode;
    window.dispatchEvent(new CustomEvent("chisel:mode", {detail: {mode: normalizedMode}}));

    buttons.forEach(function markModeButton(button) {
      button.classList.toggle("active", button.dataset.modeTarget === normalizedMode);
    });

    if (modeHint) {
      modeHint.textContent = MODE_HINTS[normalizedMode] || MODE_HINTS.portal;
    }

    try {
      const url = new URL(window.location.href);
      // A bare /chisel/ URL is the canonical Portal entry point.
      // Keep it clean instead of inserting ?mode=portal on initial load.
      if (normalizedMode === "polygon" || (normalizedMode === "send" && document.body.dataset.sendNetwork === "polygon")) {
        url.searchParams.set("coin", "evm");
        url.searchParams.set("chain", "137");
      } else if (!(normalizedMode === "portal" && (url.searchParams.has("txid") || (window.CHISEL_PORTAL_RECORD && window.CHISEL_PORTAL_RECORD.parseRoute(url.href)))) &&
          (url.searchParams.get("coin") === "evm" || url.searchParams.get("coin") === "polygon")) {
        url.searchParams.delete("coin");
        url.searchParams.delete("chain");
      }
      if (normalizedMode === "send" && document.body.dataset.sendNetwork !== "polygon") {
        url.searchParams.set("coin", elems.currency.value);
        url.searchParams.delete("chain");
      } else if (previousMode === "send" && normalizedMode === "portal" && !url.searchParams.has("txid") && !(window.CHISEL_PORTAL_RECORD && window.CHISEL_PORTAL_RECORD.parseRoute(url.href))) {
        url.searchParams.delete("coin"); url.searchParams.delete("chain");
      }
      if (!(normalizedMode === "portal" && !url.searchParams.has("mode"))) {
        url.searchParams.set("mode", normalizedMode);
        window.history.replaceState(window.history.state, "", url.toString());
      }
    } catch (error) {
      // Non-fatal. Some local/file contexts may not allow URL mutation.
    }
  }

  function bindGuiModeShell() {
    const buttons = Array.from(document.querySelectorAll("[data-mode-target]"));
    let initialMode = "portal";

    try {
      const url = new URL(window.location.href);
      const shared = url.searchParams.has("opreturn") || url.searchParams.has("share_url") ||
        url.searchParams.has("share_text") || new URLSearchParams(url.hash.slice(1)).has("opreturn");
      initialMode = url.searchParams.get("mode") || (shared ? "send" : "portal");
      const coin = url.searchParams.get("coin");
      // A Portal record keeps its explicit view and chain identity. A bare
      // ?coin=evm link still opens the Polygon workbench.
      if (coin === "evm" || coin === "polygon") {
        if ((url.searchParams.has("mode") || shared) && normalizeMode(initialMode) === "send") {
          document.body.dataset.sendNetwork = "polygon";
          initialMode = "send";
        } else if (!url.searchParams.has("mode") && !(window.CHISEL_PORTAL_RECORD && window.CHISEL_PORTAL_RECORD.parseRoute(url.href))) {
          initialMode = "polygon";
        }
      }
    } catch (error) {
      initialMode = "portal";
    }

    buttons.forEach(function bindModeButton(button) {
      button.onclick = function onModeButtonClick() {
        const card=document.getElementById("portalPersonalAccount");
        const address=document.getElementById("portalPersonalAccountAddress")?.textContent.trim();
        if(button.dataset.modeTarget==="send"&&document.body.dataset.mode==="portal"&&!card?.hidden&&address&&CHISEL.coins[card?.dataset.currency]){
          openSendForPublicAccount(card.dataset.currency,address);return;
        }
        setGuiMode(button.dataset.modeTarget);
      };
    });

    setGuiMode(initialMode);
  }

  //
  // Console tools
  //
  function setSenderWifValue(wif) {
    elems.senderWif.value = wif;
    elems.senderWif.dispatchEvent(new Event("input", { bubbles: true }));
    elems.senderWif.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function indexedNetwork(){
    return document.body.dataset.sendNetwork==="polygon"?"polygon":getCoin().NAME;
  }
  function syncIndexedSend(polygon=false){
    ++state.indexedGeneration;
    state.indexedUnlocked=false;
    const account=state.indexedSend?.accounts[indexedNetwork()]||null;
    const panel=document.getElementById("indexedSendAccount");
    if(panel)panel.hidden=!state.indexedSend;
    if(!state.indexedSend)return;
    document.getElementById("indexedSendPath").textContent=account?
      account.ticker+" · "+account.address+" · "+account.path:
      "No account for this network at the selected index.";
    document.getElementById("indexedSendStatus").textContent=account?
      "Public account loaded. Unlock this currency separately.":"No key will be reused from another currency.";
    document.getElementById("indexedSendUnlock").disabled=!account;
    state.identityPrivateKeyHex="";
    elems.senderWif.value="";
    state.expectedSendAccount=polygon?null:account;
    if(!polygon) {
      clearOutputs();
      if(account)setInputValue(elems.senderAddress,account.address);
      render();
    }
    window.dispatchEvent(new CustomEvent("chisel:indexed-send",{detail:{account}}));
    window.dispatchEvent(new CustomEvent("chisel:active-account",{detail:{}}));
  }
  function setIndexedSend(profile){
    if(!profile||state.isLoading)return;
    state.indexedSend=profile;
    state.identityPrivateKeyHex="";
    state.identityAccounts=[];
    if(profile.network==="polygon"){openPolygonSend();return;}
    document.body.dataset.sendNetwork="utxo";
    if(elems.currency.value!==profile.network){
      elems.currency.value=profile.network;
      elems.currency.dispatchEvent(new Event("change",{bubbles:true}));
    } else syncIndexedSend();
    setGuiMode("send");
  }
  async function unlockIndexedSend(){
    const profile=state.indexedSend,network=indexedNetwork(),status=document.getElementById("indexedSendStatus");
    if(state.isLoading||!profile?.accounts[network])return;
    const generation=++state.indexedGeneration;
    if(!window.PasswordCredential||!navigator.credentials?.get){
      status.textContent="Browser vault selection unavailable. To sign, load this exact currency’s child key, not the seed, into the existing key field.";return;
    }
    try{
      const credential=await navigator.credentials.get({password:true,mediation:"required"});
      if(generation!==state.indexedGeneration||state.indexedSend!==profile||indexedNetwork()!==network)return;
      if(!credential){status.textContent="No credential selected.";return;}
      const child=window.CHISEL_INDEXED_SEND.unlock(credential,profile,network);
      if(network==="polygon"){
        if(!window.CHISEL_UNLOCK_INDEXED_POLYGON?.(child.privateKey))throw Error("Could not load Polygon account");
      }else{
        const coin=getCoin();
        const imported=await CHISEL.keys.accountFromKey(child.wif,coin);
        if(generation!==state.indexedGeneration||state.indexedSend!==profile||indexedNetwork()!==network)return;
        assertSendAccount(coin,imported.account);
        elems.senderWif.value=imported.wif;
        state.indexedUnlocked=true;
        render();
      }
      status.textContent="Matching child key loaded for "+profile.accounts[network].ticker+". Switching currencies locks it.";
      window.dispatchEvent(new CustomEvent("chisel:active-account",{detail:{}}));
    }catch{
      if(generation===state.indexedGeneration)status.textContent="The selected credential did not unlock this exact account. Select its saved BIP39 seed.";
    }
  }
  function clearIndexedSend(){
    if(!state.indexedSend)return;
    clearOutputs();state.indexedSend=null;state.expectedSendAccount=null;state.indexedUnlocked=false;++state.indexedGeneration;
    elems.senderWif.value="";
    document.getElementById("indexedSendAccount").hidden=true;
    window.dispatchEvent(new CustomEvent("chisel:indexed-send",{detail:{account:null}}));
  }
  function publicSendIdentity(){
    // The header may read this while the select is briefly on the Polygon
    // navigation option, before the change handler switches workspaces.
    const coin=CHISEL.coins[elems.currency.value];
    if(!coin)return null;
    const expected=state.expectedSendAccount,active=window.CHISEL_ACTIVE_ACCOUNT;
    const account=state.indexedSend?state.indexedSend.accounts[coin.NAME]:
      expected?.currency===coin.NAME?expected:active?.currency===coin.NAME?active:null;
    if(!account?.address)return null;
    return {currency:coin.NAME,ticker:coin.TICKER,address:account.address,
      unlocked:Boolean((state.indexedSend?state.indexedUnlocked:state.identityPrivateKeyHex)&&elems.senderWif.value.trim()&&elems.senderAddress.value===account.address),
      indexed:Boolean(state.indexedSend)};
  }
  function assertSendAccount(coin,account){
    const expected=state.indexedSend?state.indexedSend.accounts[coin.NAME]:state.expectedSendAccount;
    if(state.indexedSend&&!expected)throw Error("This indexed identity has no account on the selected network.");
    if(expected&&expected.currency===coin.NAME&&account.address!==expected.address)throw Error("The key does not match the selected public identity. Choose its saved credential or switch identity.");
  }
  async function openSendForPublicAccount(currency,address){
    if(!CHISEL.coins[currency]||!address)return false;
    if(state.isLoading)return false;
    clearIndexedSend();
    const changed=elems.currency.value!==currency;
    if(changed){
      elems.currency.value=currency;state.lastUtxoCurrency=currency;
      clearRecipientRows();state.manualContext=null;
    }
    document.body.dataset.sendNetwork="utxo";
    state.expectedSendAccount={currency,address};
    clearOutputs();elems.senderWif.value="";
    setCurrencyForm();
    setInputValue(elems.senderAddress,address);
    setGuiMode("send");
    render();
    try{
      if(state.identityPrivateKeyHex&&await applyIdentityToSelectedCurrency())return true;
    }catch(_){}
    if(state.expectedSendAccount?.address===address&&getCoin().NAME===currency){
      setInputValue(elems.senderAddress,address);
      setStatusMessage("Public identity loaded. Unlock its matching saved key to sign.",false);
      startReceiveMonitor();
      window.dispatchEvent(new CustomEvent("chisel:active-account",{detail:{currency,address}}));
    }
    return true;
  }
  async function restoreSendCredential(){
    const expected=state.expectedSendAccount,coin=getCoin();
    if(!window.PasswordCredential||!navigator.credentials?.get){
      elems.senderWif.focus();setStatusMessage("Select the saved WIF in the password field. Direct credential selection is unavailable.",false);return;
    }
    try{
      const credential=await navigator.credentials.get({password:true,mediation:"required"});
      if(!credential)return;
      if(getCoin().NAME!==coin.NAME||state.expectedSendAccount!==expected)return;
      const imported=await CHISEL.keys.accountFromKey(credential.password,coin);
      if(imported.account.address!==credential.id)throw Error("Credential address mismatch.");
      assertSendAccount(coin,imported.account);
      if(getCoin().NAME!==coin.NAME||state.expectedSendAccount!==expected)return;
      elems.senderWif.value=imported.wif;
      await promoteEnteredWifToPortal();
    }catch(_){setStatusMessage("Saved key does not match this identity, or credential selection was cancelled.",true);}
  }

  function announcePortalPublicAccount(coin, account, options) {
    if (!account || !account.address || !window.CustomEvent) return false;
    window.CHISEL_ACTIVE_ACCOUNT = { currency:coin.NAME, ticker:coin.TICKER,
      network:account.network || coin.NETWORK || "", address:account.address, accountOnly:coin.ACCOUNT_ONLY === true };
    window.dispatchEvent(new CustomEvent("chisel:active-account", { detail: {
      currency: coin.NAME, ticker: coin.TICKER, network: account.network || coin.NETWORK || "",
      address: account.address, accountOnly: coin.ACCOUNT_ONLY === true
    } }));
    const opts = options || {};
    window.dispatchEvent(new CustomEvent("chisel:main-account", {
      detail: {
        address: account.address,
        coin: (coin && (coin.NAME || coin.TICKER)) || "",
        ticker: (coin && coin.TICKER) || "",
        network: account.network || "",
        label: ((coin && (coin.DISPLAY_NAME || coin.TICKER || coin.NAME)) || "WIF") + " account",
        accountOnly: coin.ACCOUNT_ONLY === true,
        explicitSearch: opts.explicitSearch === true
      }
    }));
    return true;
  }

  async function promoteEnteredWifToPortal() {
    const wif = elems.senderWif ? elems.senderWif.value.trim() : "";
    if (!wif) return;
    const coin = getCoin();
    if (!coin || typeof coin.wifToAccount !== "function") return;
    try {
      const imported = await CHISEL.accountFromSharedWif(wif, coin);
      const account = imported.account;
      if (!elems.senderWif || elems.senderWif.value.trim() !== wif || getCoin().NAME !== coin.NAME) return;
      assertSendAccount(coin,account);
      elems.senderWif.value = imported.wif;
      if(state.indexedSend){
        state.indexedUnlocked=true;
        setInputValue(elems.senderAddress,account.address);
        render();
        window.dispatchEvent(new CustomEvent("chisel:active-account",{detail:{}}));
        return;
      }
      state.expectedSendAccount={currency:coin.NAME,address:account.address};
      state.identityPrivateKeyHex = account.privateKeyHex || state.identityPrivateKeyHex;
      state.identityCompressed = account.compressed !== false;
      setInputValue(elems.senderAddress, account.address);
      render();
      announcePortalPublicAccount(coin, {
        address: account.address,
        network: account.network
      });
      if (state.identityPrivateKeyHex) {
        deriveIdentityAccounts(state.identityPrivateKeyHex).catch(function (deriveError) {
          console.warn("Cross-chain identity derivation skipped:", deriveError);
        });
      }
      startReceiveMonitor();
    } catch (error) {
      // A partially typed or wrong-network WIF is normal while editing. Do not
      // expose it in a status message, URL, localStorage, or fileProxy.
      if (elems.senderWif && elems.senderWif.value.trim() === wif && wif.length >= 50) {
        setReceiveMonitorStatus("Could not load this key. Enter a valid WIF or 32-byte hexadecimal private key.", "error");
      }
    }
  }

  async function privateKeyHexToWifForCoin(privateKeyHex, coin, compressed) {
    return CHISEL.keys.toWif(privateKeyHex, coin, compressed);
  }

  async function deriveIdentityAccounts(privateKeyHex) {
    let clean;
    try { clean = CHISEL.keys.validate(privateKeyHex); } catch (_) { return []; }

    const accounts = [];
    const coins = CHISEL.getCoins().filter(function (coin) {
      return coin && coin.NAME && typeof coin.wifToAccount === "function";
    });

    for (let i = 0; i < coins.length; i += 1) {
      const coin = coins[i];
      try {
        const wif = await privateKeyHexToWifForCoin(clean, coin, state.identityCompressed);
        const account = await coin.wifToAccount(wif);
        accounts.push({
          currency: coin.NAME,
          ticker: coin.TICKER || coin.NAME,
          label: coin.DISPLAY_NAME || coin.NAME,
          network: account.network || "",
          wif: wif,
          address: account.address,
          accountOnly: coin.ACCOUNT_ONLY === true,
          compressedAddress: account.compressedAddress || account.address
        });
      } catch (error) {
        console.warn("Could not derive identity account for", coin.NAME, error);
      }
    }

    if (state.identityPrivateKeyHex !== clean) return [];
    state.identityAccounts = accounts;

    if (window.CustomEvent && accounts.length) {
      window.CHISEL_PUBLIC_ACCOUNTS = accounts.map(function (account) {
        return { currency:account.currency, ticker:account.ticker, label:account.label, network:account.network,
          address:account.address, accountOnly:account.accountOnly };
      });
      window.dispatchEvent(new CustomEvent("chisel:identity-accounts", {
        detail: {
          accounts: accounts.map(function (account) {
            return {
              currency: account.currency,
              ticker: account.ticker,
              label: account.label,
              network: account.network,
              address: account.address,
              accountOnly: account.accountOnly
            };
          })
        }
      }));
    }

    return accounts;
  }

  async function applyIdentityToSelectedCurrency() {
    const privateKeyHex = state.identityPrivateKeyHex;
    if (!privateKeyHex) return false;

    const coin = getCoin();
    const wif = await privateKeyHexToWifForCoin(privateKeyHex, coin, state.identityCompressed);
    const account = await coin.wifToAccount(wif);

    if (getCoin().NAME !== coin.NAME || state.identityPrivateKeyHex !== privateKeyHex) return false;
    assertSendAccount(coin,account);
    state.expectedSendAccount={currency:coin.NAME,address:account.address};
    elems.senderWif.value = wif;
    setInputValue(elems.senderAddress, account.address);
    setAccountData({
      currency: coin.NAME,
      ticker: coin.TICKER,
      network: account.network,
      compressed: account.compressed,
      address: account.address,
      compressedAddress: account.compressedAddress || account.address,
      uncompressedAddress: account.uncompressedAddress,
      privateKeyHex: account.privateKeyHex
    });
    announcePortalPublicAccount(coin, {
      address: account.address,
      network: account.network
    });
    render();
    startReceiveMonitor();
    return true;
  }

  function setCurrencyValue(currencyKey) {
    const normalized = String(currencyKey || "").trim();
    const keys = Object.keys(CURRENCY_DEFINITIONS);
    let matchedKey = normalized;
    let i;
    let j;

    for (i = 0; i < keys.length; i += 1) {
      const definition = CURRENCY_DEFINITIONS[keys[i]];

      if (definition.key === normalized || definition.label === normalized) {
        matchedKey = definition.key;
        break;
      }

      for (j = 0; j < definition.aliases.length; j += 1) {
        if (String(definition.aliases[j]).toLowerCase() === normalized.toLowerCase()) {
          matchedKey = definition.key;
          break;
        }
      }

      if (matchedKey === definition.key) {
        break;
      }
    }

    elems.currency.value = matchedKey || DEFAULT_CURRENCY_KEY;
    elems.currency.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function getPendingQrPayload() {
    let raw = "";

    try {
      raw = window.sessionStorage.getItem("chisel.pendingQrScan") || window.localStorage.getItem("chisel.pendingQrScan") || "";
    } catch (error) {
      raw = "";
    }

    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw);
    } catch (error) {
      return null;
    }
  }

  function clearPendingQrPayload() {
    try {
      window.sessionStorage.removeItem("chisel.pendingQrScan");
      window.localStorage.removeItem("chisel.pendingQrScan");
    } catch (error) {}
  }

  function loadPendingQrPayload(payload, sourceLabel) {
    if (!payload || (!payload.wif && !payload.privateKeyHex)) {
      return false;
    }

    clearIndexedSend();
    state.expectedSendAccount=null;
    if (payload.privateKeyHex) {
      state.identityPrivateKeyHex = CHISEL.keys.validate(payload.privateKeyHex);
      state.identityCompressed = payload.compressed !== false;
    }

    if (payload.currency && payload.currency !== elems.currency.value) {
      setCurrencyValue(payload.currency);
    }

    clearOutputs();
    if (payload.wif) setSenderWifValue(payload.wif);
    if (payload.address) {
      setInputValue(elems.senderAddress, String(payload.address).trim());
    }
    if (state.identityPrivateKeyHex) {
      applyIdentityToSelectedCurrency().then(function () {
        return deriveIdentityAccounts(state.identityPrivateKeyHex);
      }).catch(function (error) {
        console.warn("Could not initialize scanned cross-chain identity:", error);
      });
    }
    setStatusMessage(
      "Loaded booklet identity from " + (sourceLabel || "QR scanner") +
      (payload.address ? ". Its public address is ready in Portal." : ". Deriving its public address...") +
      " Use ADD RECORD or Send only when you want to write.",
      false
    );

    if (payload.autosend) {
      elems.sendButton.click();
    }

    return true;
  }

  function loadPendingQrPayloadFromStorage() {
    const payload = getPendingQrPayload();

    if (loadPendingQrPayload(payload, "browser storage")) {
      clearPendingQrPayload();
    }
  }

  function handleQrScannerMessage(event) {
    if (event.origin !== window.location.origin) {
      return;
    }

    const data = event.data || {};

    if (data.type !== "chisel.loadWif") {
      return;
    }

    loadPendingQrPayload({
      currency: data.currency,
      wif: data.wif,
      address: data.address,
      privateKeyHex: data.privateKeyHex,
      compressed: data.compressed,
      autosend: false
    }, "scanner window");
  }

  function openQrScanner() {
    const url = "tools/recorder/index.html?scanMode=key4&currency=" +
      encodeURIComponent(elems.currency.value || DEFAULT_CURRENCY_KEY);
    const popup = window.open(url,"chiselKeyCapture","width=980,height=900");

    if (!popup) {
      window.location.href = url;
    }
  }

  function openArtifactScanner() {
    const url = "tools/recorder/index.html?scanMode=artifact1&currency=" +
      encodeURIComponent(elems.currency.value || DEFAULT_CURRENCY_KEY);
    const popup = window.open(url,"chiselArtifactCapture","width=980,height=900");

    if (!popup) {
      window.location.href = url;
    }
  }

  function openRecordScanner() {
    window.location.href = "tools/recorder/index.html?scanMode=record1";
  }

  function normalizeScannedRecipientAddress(rawValue) {
    let value = String(rawValue || "").trim();
    let url;

    if (!value) return "";

    // Common wallet QR forms: litecoin:L..., digibyte:D..., ravencoin:R...
    // Keep this deliberately generic so an obviously-unspendable address is
    // treated exactly like a spendable destination.
    if (/^[a-z][a-z0-9+.-]*:[^/]/i.test(value)) {
      value = value.slice(value.indexOf(":") + 1);
      value = value.split("?")[0].split("#")[0];
      try {
        value = decodeURIComponent(value);
      } catch (error) {}
      return value.trim();
    }

    try {
      url = new URL(value);
      value =
        url.searchParams.get("address") ||
        url.searchParams.get("recipient") ||
        url.searchParams.get("to") ||
        "";
      if (value) return value.trim();
    } catch (error) {}

    return value;
  }

  async function stopRecipientQrScanner() {
    const scanner = recipientQrScanner;

    if (!scanner || recipientQrStopping) return;

    recipientQrStopping = true;
    recipientQrScanner = null;

    try {
      await scanner.stop();
    } catch (error) {
      // It may already be stopped after a successful scan.
    }

    try {
      await scanner.clear();
    } catch (error) {}

    recipientQrStopping = false;
  }

  async function closeRecipientQrScanner() {
    await stopRecipientQrScanner();

    if (elems.recipientQrDialog && elems.recipientQrDialog.open) {
      try {
        elems.recipientQrDialog.close();
      } catch (error) {
        elems.recipientQrDialog.removeAttribute("open");
      }
    }
  }

  async function acceptRecipientQr(decodedText) {
    const address = normalizeScannedRecipientAddress(decodedText);

    if (!address) {
      setStatusMessage("QR code did not contain a recipient address.", true);
      return;
    }

    if (elems.spendableAddress) {
      elems.spendableAddress.value = address;
      elems.spendableAddress.dispatchEvent(new Event("input", { bubbles: true }));
      elems.spendableAddress.focus();
    }

    if (elems.recipientQrValue) {
      elems.recipientQrValue.textContent = address;
    }

    setStatusMessage("Recipient address loaded from QR. Enter the amount, then add the address output.", false);
    await closeRecipientQrScanner();
  }

  async function openRecipientQrScanner() {
    let cameras;
    let cameraConfig;

    if (!window.Html5Qrcode || !elems.recipientQrDialog || !elems.recipientQrReader) {
      setStatusMessage("The recipient QR camera scanner is unavailable in this browser.", true);
      return;
    }

    await stopRecipientQrScanner();

    if (elems.recipientQrValue) {
      elems.recipientQrValue.textContent = "Waiting for QR...";
    }

    try {
      if (typeof elems.recipientQrDialog.showModal === "function") {
        if (!elems.recipientQrDialog.open) elems.recipientQrDialog.showModal();
      } else {
        elems.recipientQrDialog.setAttribute("open", "");
      }

      recipientQrScanner = new window.Html5Qrcode("recipientQrReader");
      cameras = await window.Html5Qrcode.getCameras();

      if (cameras && cameras.length) {
        const backCamera = cameras.find(function findBackCamera(camera) {
          return /back|rear|environment/i.test(camera.label || "");
        });
        cameraConfig = backCamera ? backCamera.id : { facingMode: "environment" };
      } else {
        cameraConfig = { facingMode: "environment" };
      }

      await recipientQrScanner.start(
        cameraConfig,
        { fps: 10, qrbox: { width: 250, height: 250 } },
        function onRecipientQrSuccess(decodedText) {
          acceptRecipientQr(decodedText);
        },
        function onRecipientQrFailure() {}
      );
    } catch (error) {
      await stopRecipientQrScanner();
      if (elems.recipientQrDialog && elems.recipientQrDialog.open) {
        try { elems.recipientQrDialog.close(); } catch (closeError) {}
      }
      setStatusMessage("Could not open camera for recipient QR: " + (error.message || String(error)), true);
    }
  }

  function showSenderAddressQr() {
    const address = elems.senderAddress ? elems.senderAddress.value.trim() : "";

    if (!address) {
      setStatusMessage("Derive or scan a public address before showing its QR code.", true);
      return;
    }

    if (!elems.senderAddressQrDialog || !elems.senderAddressQrCode || !window.QRCode) {
      setStatusMessage("The public-address QR display is unavailable in this browser.", true);
      return;
    }

    const definition = CURRENCY_DEFINITIONS[elems.currency ? elems.currency.value : ""];

    if (elems.senderAddressQrTitle) {
      elems.senderAddressQrTitle.textContent =
        (definition ? definition.label + " " : "") + "public address";
    }
    if (elems.senderAddressQrValue) {
      elems.senderAddressQrValue.textContent = address;
    }

    elems.senderAddressQrCode.textContent = "";

    try {
      if (typeof elems.senderAddressQrDialog.showModal === "function") {
        if (!elems.senderAddressQrDialog.open) {
          elems.senderAddressQrDialog.showModal();
        }
      } else {
        elems.senderAddressQrDialog.setAttribute("open", "");
      }

      new window.QRCode(elems.senderAddressQrCode, {
        text: address,
        width: 320,
        height: 320,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M
      });
    } catch (error) {
      if (typeof elems.senderAddressQrDialog.close === "function" && elems.senderAddressQrDialog.open) {
        elems.senderAddressQrDialog.close();
      } else {
        elems.senderAddressQrDialog.removeAttribute("open");
      }
      setStatusMessage("Could not render the public-address QR code: " + (error.message || String(error)), true);
    }
  }

  function searchSenderAddressAsThunderword() {
    const address = elems.senderAddress ? elems.senderAddress.value.trim() : "";

    if (!address) {
      setStatusMessage("Derive or scan a public address before searching it.", true);
      return;
    }

    const coin = getCoin();
    setGuiMode("portal");

    if (!announcePortalPublicAccount(coin, {
      address: address,
      network: state.account && state.account.network ? state.account.network : ""
    }, { explicitSearch: true })) {
      setStatusMessage("Portal address search is unavailable in this browser.", true);
    }
  }

  function getPendingArtifactPayload() {
    let raw = "";

    try {
      raw = window.sessionStorage.getItem(ARTIFACT_PAYLOAD_STORAGE_KEY) || window.localStorage.getItem(ARTIFACT_PAYLOAD_STORAGE_KEY) || "";
    } catch (error) {
      raw = "";
    }

    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw);
    } catch (error) {
      return null;
    }
  }

  function clearPendingArtifactPayload() {
    try {
      window.sessionStorage.removeItem(ARTIFACT_PAYLOAD_STORAGE_KEY);
      window.localStorage.removeItem(ARTIFACT_PAYLOAD_STORAGE_KEY);
    } catch (error) {}
  }

  function loadArtifactPayload(payload, sourceLabel) {
    const recipients = payload && Array.isArray(payload.recipients) ? payload.recipients : [];
    const replaceRecipients = Boolean(payload && payload.replaceRecipients);
    let addedCount = 0;

    if (!payload || (!payload.opReturnAscii && !payload.opReturnHex && recipients.length === 0)) {
      return false;
    }

    if (payload.currency) {
      setCurrencyValue(payload.currency);
    }

    if (payload.schema === "chisel-artifact-index-v1") {
      elems.opReturnAscii.value = "";
      elems.opReturnHex.value = "";
      elems.opReturnAscii.dispatchEvent(new Event("input", { bubbles: true }));
      elems.opReturnHex.dispatchEvent(new Event("input", { bubbles: true }));
    }

    if (typeof payload.opReturnAscii === "string") {
      elems.opReturnAscii.value = payload.opReturnAscii;
      elems.opReturnHex.value = "";
      elems.opReturnAscii.dispatchEvent(new Event("input", { bubbles: true }));
    }

    if (typeof payload.opReturnHex === "string" && payload.opReturnHex.trim()) {
      const normalizedArtifactHex = normalizeHex(payload.opReturnHex);
      if (!isHex(normalizedArtifactHex) || normalizedArtifactHex.length % 2 !== 0) {
        throw new Error("Artifact OP_RETURN HEX is not valid even-length hex.");
      }
      elems.opReturnAscii.value = "";
      elems.opReturnHex.value = normalizedArtifactHex.toLowerCase();
      elems.opReturnHex.dispatchEvent(new Event("input", { bubbles: true }));
    }

    if (replaceRecipients && elems.recipientRows) {
      elems.recipientRows.innerHTML = "";
    }

    recipients.slice(0, 100).forEach(function appendArtifactRecipient(recipient) {
      const address = recipient && typeof recipient.address === "string" ? recipient.address.trim() : "";
      const amount = recipient && typeof recipient.amount !== "undefined" ? String(recipient.amount).trim() : "";

      if (!address || !amount || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
        return;
      }

      addRecipientRow(address, amount, {
        outputType: recipient.outputType === "standard" ? "standard" : "unspendable",
        note: typeof recipient.note === "string" ? recipient.note : "artifact analyzer"
      });
      addedCount += 1;
    });

    setSuggestedFeeValue();
    setGuiMode("send");
    const artifactNote = payload.schema === "chisel-artifact-index-v1"
      ? "Artifact " + payload.artifactId + " index loaded: " + payload.artifactAddress +
        ". No OP_RETURN is required."
      : payload.schema === "chisel-artifact-registration-v1"
        ? "Artifact " + payload.artifactId + " registration loaded: version " + payload.protocolVersion +
          ", type " + payload.artifactType + ", OP_RETURN " + payload.opReturnHex + "."
        : "Loaded artifact plan from " + (sourceLabel || "payload analyzer") + ": OP_RETURN" +
          (addedCount ? " and " + addedCount + " ordered output(s)" : "") + ".";

    setStatusMessage(
      artifactNote +
      (replaceRecipients
        ? " Existing recipient rows were replaced; review output order before signing."
        : " Existing recipient rows were preserved; review output order before signing."),
      false
    );

    return true;
  }

  function loadPendingArtifactPayloadFromStorage() {
    const payload = getPendingArtifactPayload();

    if (loadArtifactPayload(payload, "browser storage")) {
      clearPendingArtifactPayload();
    }
  }

  async function loadSharedOpReturnFromUrl() {
    const url = new URL(window.location.href);
    const fragment = new URLSearchParams(url.hash.slice(1));
    const direct = fragment.get("opreturn") ?? url.searchParams.get("opreturn");
    const shareUrl = url.searchParams.get("share_url");
    const shareText = url.searchParams.get("share_text");
    // Android share sheets frequently provide a URL in text, not url.
    // Extract a web URL without accidentally etching a title + URL together.
    const sharedValue = shareUrl || shareText;
    const match = sharedValue && sharedValue.match(/https?:\/\/[^\s<>"']+/i);
    const text = direct ?? (sharedValue === null ? null : (match ? match[0] : sharedValue));

    if (text === null) return false;
    if (!text.trim() || new TextEncoder().encode(text).byteLength > 4096) {
      setStatusMessage("Shared OP_RETURN must contain between 1 and 4,096 bytes. The selected chain's payload limit still applies.", true);
      return false;
    }

    // Imported rich fields are presentation only. The ordinary draft loader
    // still receives text only: never keys, currency, outputs or signing options.
    const recordError = window.CHISEL_RECORD_PREVIEW
      ? window.CHISEL_RECORD_PREVIEW.receive(fragment.get("record") ?? url.searchParams.get("record"), text) : "";
    // The Portal owns discovery, regardless of whether the share came from
    // Mogwai, a copied URL, or a Chisel link. Do not open Send for a match.
    let existingRecord = null;
    const originalShareUrl = url.href;
    let shareInterrupted = false;
    const interruptShare = () => { shareInterrupted = true; };
    window.addEventListener("pointerdown", interruptShare, {once:true,capture:true});
    window.addEventListener("keydown", interruptShare, {once:true,capture:true});
    const mayNavigate = () => !shareInterrupted && window.location.href === originalShareUrl;
    if (/https?:\/\/(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\//i.test(text)) {
      setStatusMessage("Checking whether this video is already in the ledger…", false);
    }
    if (window.CHISEL_PORTAL && typeof window.CHISEL_PORTAL.resolveSharedYoutube === "function") {
      try { existingRecord = await window.CHISEL_PORTAL.resolveSharedYoutube(text, mayNavigate); }
      catch (error) { console.warn("Shared video resolution:", error); }
    }
    window.removeEventListener("pointerdown", interruptShare, true);
    window.removeEventListener("keydown", interruptShare, true);
    if (!existingRecord && !mayNavigate()) return false;
    if (!existingRecord && !loadArtifactPayload({ opReturnAscii: text }, "shared link")) return false;
    try {
      const consumed = new URL(window.location.href);
      consumed.searchParams.delete("opreturn");
      consumed.searchParams.delete("share_url");
      consumed.searchParams.delete("share_text");
      consumed.searchParams.delete("share_title");
      consumed.searchParams.delete("record");
      if (fragment.has("opreturn") || fragment.has("record")) {
        fragment.delete("opreturn");
        fragment.delete("record");
        consumed.hash = fragment.toString();
      }
      window.history.replaceState(null, "", consumed.toString());
    } catch (error) {}
    if (existingRecord) return true;
    // Drivers receive only public share presentation metadata, never signing credentials.
    let sharedTitle = "";
    try {
      const raw = fragment.get("record") ?? url.searchParams.get("record");
      const record = window.CHISEL_RECORD_PREVIEW && window.CHISEL_RECORD_PREVIEW.parseRecord(raw, text);
      sharedTitle = record && (record.summary.title || record.metadata?.title) || "";
    } catch (_) {}
    window.dispatchEvent(new CustomEvent("chisel:share-loaded", {detail:{content:text,title:sharedTitle}}));
    if (recordError) setStatusMessage(recordError + " OP_RETURN text was loaded; review the preview below.", true);
    if (elems.opReturnAscii.focus) elems.opReturnAscii.focus();
    const preview = elems.draftRecordPreview;
    if (preview && !preview.hidden) preview.scrollIntoView({block: "start"});
    else if (elems.opReturnAscii.scrollIntoView) elems.opReturnAscii.scrollIntoView({ block: "center" });
    return true;
  }

  function handleArtifactAnalyzerMessage(event) {
    if (event.origin !== window.location.origin && event.origin !== "null") {
      return;
    }

    const data = event.data || {};

    if (data.type !== "chisel.loadArtifactPayload") {
      return;
    }

    if (loadArtifactPayload(data.payload, "analyzer window")) {
      clearPendingArtifactPayload();
    }
  }

  function openPayloadAnalyzer() {
    const url = "tools/payloadAnalyzer/index.html?currency=" + encodeURIComponent(elems.currency.value || DEFAULT_CURRENCY_KEY);
    const popup = window.open(url, "chiselPayloadAnalyzer", "width=1120,height=900");

    if (!popup) {
      window.location.href = url;
    }
  }

  function openImageEncoder() {
    const url = "tools/imageEncoder/index.html";
    const popup = window.open(url, "chiselImageEncoder", "width=1180,height=900");

    if (!popup) {
      window.location.href = url;
    }
  }

  window.loadWifAndSend = function loadWifAndSend(wif) {
    if (!wif) {
      throw new Error("WIF is required.");
    }

    setSenderWifValue(wif);
    elems.sendButton.click();
  };

  window.loadCurrencyWifAndSend = function loadCurrencyWifAndSend(currencyKey, wif) {
    if (!currencyKey) {
      throw new Error("Currency key is required.");
    }

    if (!wif) {
      throw new Error("WIF is required.");
    }

    setCurrencyValue(currencyKey);
    setSenderWifValue(wif);
    elems.sendButton.click();
  };

  //
  // Init
  //

function init() {
  try {
    setAppVersion();
    setCurrencyOptions();
    setCurrencyForm();
    setStatusMessage(STATUS_IDLE, false);
    bindGuiModeShell();
    populateEtchFixtureSelect();

    elems.sendButton.onclick = onClickSendButton;
    if (window.chiselActivity) window.chiselActivity("Send", "Button handler attached");
    const switchIdentityButton = document.getElementById("switchIdentityButton");
    if (switchIdentityButton) {
      switchIdentityButton.onclick = function () {
        stopReceiveMonitor();
        clearIndexedSend();
        state.identityPrivateKeyHex = "";
        state.expectedSendAccount = null;
        state.identityAccounts = [];
        state.identityCompressed = true;
        window.CHISEL_PUBLIC_ACCOUNTS = [];
        window.CHISEL_ACTIVE_ACCOUNT = null;
        window.dispatchEvent(new CustomEvent("chisel:active-account", { detail:{} }));
        window.dispatchEvent(new CustomEvent("chisel:identity-accounts", { detail:{ accounts:[] } }));
        state.account = null;
        state.utxos = [];
        elems.senderWif.value = "";
        setInputValue(elems.senderAddress, "");
        clearOutputs();
        render();
        setStatusMessage("Identity cleared. Select another saved WIF from your password manager.", false);
        elems.senderWif.focus();
        if (window.chiselActivity) window.chiselActivity("Identity", "Switched to account selection");
      };
    }
    elems.senderWif.onkeydown = onKeydownSenderWif;
    const loadIdentityButton = document.getElementById("loadIdentityButton");
    if (loadIdentityButton) loadIdentityButton.onclick = promoteEnteredWifToPortal;
    const restore=document.getElementById("restoreSenderCredential");
    if(restore)restore.onclick=restoreSendCredential;
    elems.senderWif.addEventListener("input",()=>{
      if(state.indexedSend){
        ++state.indexedGeneration;
        state.indexedUnlocked=false;
        render();
        window.dispatchEvent(new CustomEvent("chisel:active-account",{detail:{}}));
      }
    });
    elems.senderWif.onchange = function onSenderWifChange() {
      stopReceiveMonitor();
      promoteEnteredWifToPortal();
    };
    elems.currency.onchange = onChangeCurrency;
    elems.currency.addEventListener("change", setUnspendableKindOptions);
    window.addEventListener("chisel:thunderwords-changed",setCommonAddressOptions);
    elems.opReturnAscii.oninput = onInputOpReturnAscii;
    // Pasting a complete YouTube URL directly into Chisel follows the same
    // resolution path as a link handed off by the Android share shim.
    elems.opReturnAscii.addEventListener("change", function () {
      resolveExistingVideoFromSend().catch(function (error) {
        console.warn("Direct video resolution:", error);
      });
    });
    elems.opReturnHex.oninput = onInputOpReturnHex;
    if (elems.ipfsField) {
      elems.ipfsField.oninput = onInputIpfsField;
    }
    elems.feeRvn.oninput = onInputFee;
    elems.addRecipientButton.onclick = onClickAddRecipientButton;
    if (elems.addSpendableButton) {
      elems.addSpendableButton.onclick = onClickAddSpendableButton;
    }
    if (elems.addUnspendableButton) {
      elems.addUnspendableButton.onclick = onClickAddUnspendableButton;
    }
    if (elems.addCommonAddressButton) {
      elems.addCommonAddressButton.onclick = onClickAddCommonAddressButton;
    }

    if (elems.prepareDraftButton) {
      elems.prepareDraftButton.onclick = function onClickPrepareDraftButton() {
        runManualStep(prepareManualDraftFromForm);
      };
    }

    if (elems.utxoToVinButton) {
      elems.utxoToVinButton.onclick = function onClickUtxoToVinButton() {
        runManualStep(function manualUtxoToVinStep() {
          buildVinFromManualUtxoJson();
          return Promise.resolve();
        });
      };
    }

    if (elems.createRawButton) {
      elems.createRawButton.onclick = function onClickCreateRawButton() {
        runManualStep(createRawFromManualJson);
      };
    }

    if (elems.signRawButton) {
      elems.signRawButton.onclick = function onClickSignRawButton() {
        runManualStep(signRawFromManualHex);
      };
    }

    if (elems.sendRawButton) {
      elems.sendRawButton.onclick = function onClickSendRawButton() {
        runManualStep(sendSignedRawFromManualHex);
      };
    }

    if (elems.loadManualFromReviewButton) {
      elems.loadManualFromReviewButton.onclick = function onClickLoadManualFromReviewButton() {
        loadManualEditorsFromState();
        setStatusMessage("Loaded current review values into the manual pipeline boxes.", false);
      };
    }

    if (elems.loadEtchFixtureButton) {
      elems.loadEtchFixtureButton.onclick = function onClickLoadEtchFixtureButton() {
        runManualStep(function manualLoadFixtureStep() {
          loadSelectedEtchFixture();
          return Promise.resolve();
        });
      };
    }

    if (elems.saveManualDraftButton) {
      elems.saveManualDraftButton.onclick = function onClickSaveManualDraftButton() {
        runManualStep(function manualSaveDraftStep() {
          saveManualDraft();
          return Promise.resolve();
        });
      };
    }

    if (elems.restoreManualDraftButton) {
      elems.restoreManualDraftButton.onclick = function onClickRestoreManualDraftButton() {
        runManualStep(function manualRestoreDraftStep() {
          restoreManualDraft();
          return Promise.resolve();
        });
      };
    }

    if (elems.clearManualDraftButton) {
      elems.clearManualDraftButton.onclick = function onClickClearManualDraftButton() {
        clearManualEditors();
      };
    }

    if (elems.exportRpcCommandsButton) {
      elems.exportRpcCommandsButton.onclick = function onClickExportRpcCommandsButton() {
        runManualStep(function manualExportRpcStep() {
          exportRpcCommandsToManualBox();
          return Promise.resolve();
        });
      };
    }

    if (elems.confirmManualBroadcast) {
      elems.confirmManualBroadcast.onchange = render;
    }

    if (elems.saveCredentialButton) {
      elems.saveCredentialButton.onclick = function onSaveCredentialButton() {
        saveWalletCredential();
      };
    }

    if (elems.wifScanButton) {
      elems.wifScanButton.onclick = openQrScanner;
    }
    if (elems.artifactScanButton) {
      elems.artifactScanButton.onclick = openArtifactScanner;
    }
    if (elems.recordScanButton) {
      elems.recordScanButton.onclick = openRecordScanner;
    }

    if (elems.recipientQrScanButton) {
      elems.recipientQrScanButton.onclick = function onClickRecipientQrScanButton() {
        openRecipientQrScanner();
      };
    }

    if (elems.closeRecipientQrButton) {
      elems.closeRecipientQrButton.onclick = function onClickCloseRecipientQrButton() {
        stopRecipientQrScanner();
      };
    }

    if (elems.recipientQrDialog) {
      elems.recipientQrDialog.addEventListener("close", stopRecipientQrScanner);
      elems.recipientQrDialog.addEventListener("cancel", stopRecipientQrScanner);
    }

    if (elems.showSenderAddressQrButton) {
      elems.showSenderAddressQrButton.onclick = showSenderAddressQr;
    }

    if (elems.searchSenderAddressButton) {
      elems.searchSenderAddressButton.onclick = searchSenderAddressAsThunderword;
    }

    if (elems.checkFundsButton) {
      elems.checkFundsButton.onclick = function onCheckFundsButton() {
        checkSenderFunds({allowArrivalAlert:false});
      };
    }

    if (elems.payloadAnalyzerButton) {
      elems.payloadAnalyzerButton.onclick = openPayloadAnalyzer;
    }

    if (elems.imageEncoderButton) {
      elems.imageEncoderButton.onclick = openImageEncoder;
    }

    window.addEventListener("beforeunload",function () {
      if (state.receiveWatchTimer) clearInterval(state.receiveWatchTimer);
    });
    window.addEventListener("message", handleQrScannerMessage);
    window.addEventListener("message", handleArtifactAnalyzerMessage);
    loadPendingQrPayloadFromStorage();
    loadPendingArtifactPayloadFromStorage();
    loadSharedOpReturnFromUrl();
    window.addEventListener("hashchange", loadSharedOpReturnFromUrl);

    updateRecipientCostPreview();
    render();
  } catch (error) {
    console.error(error);
    if (window.chiselActivity) window.chiselActivity("Initialization", "Send unavailable: initialization failed", "error");
    try { setStatusMessage(error.message || String(error), true); } catch (_) {}
  }
}

  init();

  window.setGuiMode = setGuiMode;
  window.openPolygonSend = openPolygonSend;
  window.openSendForPublicAccount = openSendForPublicAccount;
  window.CHISEL_SEND_IDENTITY = publicSendIdentity;
  window.CHISEL_INDEXED_ACCOUNT = currency => state.indexedSend?.accounts[currency]||null;
  window.addEventListener("pagehide",clearIndexedSend);
  document.getElementById("indexedSendUnlock")?.addEventListener("click",unlockIndexedSend);
  document.getElementById("indexedSendClear")?.addEventListener("click",clearIndexedSend);
  window.addEventListener("DOMContentLoaded",()=>{
    const url=new URL(window.location.href);
    if(url.searchParams.get("indexed")!=="1")return;
    let profile=null;
    try{profile=window.CHISEL_INDEXED_SEND?.take(window.sessionStorage);}catch{}
    url.searchParams.delete("indexed");
    window.history.replaceState(window.history.state,"",url.href);
    if(profile)setIndexedSend(profile);
    else setStatusMessage("Indexed identity expired. Open Send again from Identity.",true);
  },{once:true});
  window.getCoin = getCoin;
  window.getCoinName = getCoinName;
  window.runBuildSignDecodeSend = runBuildSignDecodeSend;
  window.prepareTransactionDraftFromForm = prepareTransactionDraftFromForm;
  window.createRawFromManualJson = createRawFromManualJson;
  window.signRawFromManualHex = signRawFromManualHex;
  window.sendSignedRawFromManualHex = sendSignedRawFromManualHex;
  window.buildVinFromManualUtxoJson = buildVinFromManualUtxoJson;
  window.exportRpcCommandsToManualBox = exportRpcCommandsToManualBox;
  window.loadSelectedEtchFixture = loadSelectedEtchFixture;
  window.saveManualDraft = saveManualDraft;
  window.restoreManualDraft = restoreManualDraft;
  window.addRecipient = addRecipientRow;
  window.addUnspendableRecipientFromTool = addUnspendableRecipientFromTool;
  window.clearRecipients = clearRecipientRows;
  window.buildTransactionContext = buildTransactionContext;
  window.signTransactionContext = signTransactionContext;
  window.sendTransactionContext = sendTransactionContext;
  window.checkSenderFunds = checkSenderFunds;
  window.startReceiveMonitor = startReceiveMonitor;
  window.saveWalletCredential = saveWalletCredential;
  window.openArtifactScanner = openArtifactScanner;
  if (window.CHISEL_INTERACTIONS) window.CHISEL_COMMENT_SIGNER = window.CHISEL_INTERACTIONS.createCommentSigner({
    crypto: CHISEL, privateKey: function () { return state.identityPrivateKeyHex || ""; }
  });
})();
