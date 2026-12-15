(function () {
  'use strict';

  /* ========================================================================
     Constants
     ======================================================================== */

  var GROUPS = ['all', 'dxmath', 'directx'];
  var GROUP_LABELS = {
    all: 'すべて',
    dxmath: 'DirectXMath（計算）',
    directx: 'DirectX 基礎（描画）'
  };
  var QUICK_SEARCH_TERMS = [
    '移動',
    '回転',
    '距離',
    '角度',
    '反射',
    '当たり判定',
    '2D',
    'カメラ',
    '行列',
    'シェーダー',
    'テクスチャ',
    '半透明'
  ];
  var CODE_KEYS = ['dx11', 'dx12'];

  var KEYWORDS = new Set([
    'alignas', 'alignof', 'auto', 'bool', 'break', 'case', 'catch', 'char',
    'class', 'const', 'constexpr', 'continue', 'default', 'delete', 'do',
    'double', 'else', 'enum', 'explicit', 'extern', 'false', 'final', 'float',
    'for', 'friend', 'goto', 'if', 'inline', 'int', 'long', 'mutable',
    'namespace', 'new', 'noexcept', 'nullptr', 'operator', 'override',
    'private', 'protected', 'public', 'register', 'return', 'short', 'signed',
    'sizeof', 'static', 'static_assert', 'static_cast', 'reinterpret_cast',
    'const_cast', 'dynamic_cast', 'struct', 'switch', 'template', 'this',
    'throw', 'true', 'try', 'typedef', 'typename', 'union', 'unsigned',
    'using', 'virtual', 'void', 'volatile', 'while'
  ]);

  var TYPES = new Set([
    'HRESULT', 'HWND', 'HANDLE', 'UINT', 'INT', 'BOOL', 'TRUE', 'FALSE',
    'FLOAT', 'ComPtr', 'XMVECTOR', 'FXMVECTOR', 'GXMVECTOR', 'HXMVECTOR',
    'CXMVECTOR', 'XMMATRIX', 'FXMMATRIX', 'CXMMATRIX', 'XMFLOAT2',
    'XMFLOAT3', 'XMFLOAT4', 'XMFLOAT4X4', 'BoundingBox', 'BoundingSphere'
  ]);

  var TYPE_PATTERN = /^(?:ID3D1[012]|IDXGI|D3D1[012]_|DXGI_|D3D_)/;

  // Single-pass tokenizer: comments | preprocessor | strings | numbers | identifiers
  var TOKEN_RE = /(\/\/[^\r\n]*|\/\*[\s\S]*?\*\/)|(^[ \t]*#[^\r\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b0[xX][0-9a-fA-F]+[uUlL]*\b|\b(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?[fFuUlL]*\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/gm;

  /* ========================================================================
     State & Stores
     ======================================================================== */

  var state = {
    activeGroup: 'all',
    dxVersion: 'all', // 将来実装する DX11/DX12 切り替え用の型 ('all' | 'dx11' | 'dx12')
    searchQuery: '',
    searchHighlightRe: null,
    codeOverrides: Object.create(null),
    activeSidebarId: '',
    filteredByGroup: { all: [], dxmath: [], directx: [] }
  };

  var data = { glossary: {}, functions: [] };
  var itemById = Object.create(null);
  var searchIndex = [];
  var codeRegistry = Object.create(null);
  var copyTimers = new WeakMap();
  var toastTimer = null;
  var jumpHighlightTimer = null;
  var lastHighlightedCard = null;
  var dom = {};

  /* ========================================================================
     Utilities
     ======================================================================== */

  function escapeHtml(value) {
    var str = value == null ? '' : String(value);
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function setToggleState(el, isActive, ariaAttr) {
    el.classList.toggle('active', isActive);
    el.setAttribute(ariaAttr || 'aria-pressed', isActive ? 'true' : 'false');
  }

  /* ========================================================================
     Syntax & Text Highlighting
     ======================================================================== */

  function highlightCode(rawCode) {
    var code = rawCode == null ? '' : String(rawCode).replace(/\r\n/g, '\n');
    var out = [];
    var lastIndex = 0;
    var match;

    TOKEN_RE.lastIndex = 0;
    while ((match = TOKEN_RE.exec(code)) !== null) {
      if (match.index > lastIndex) {
        out.push(escapeHtml(code.slice(lastIndex, match.index)));
      }

      var tokenText = match[0];
      var tokClass = null;

      if (match[1]) {
        tokClass = 'tok-cmt';
      } else if (match[2]) {
        tokClass = 'tok-pre';
      } else if (match[3]) {
        tokClass = 'tok-str';
      } else if (match[4]) {
        tokClass = 'tok-num';
      } else if (match[5]) {
        if (KEYWORDS.has(tokenText)) {
          tokClass = 'tok-kw';
        } else if (TYPES.has(tokenText) || TYPE_PATTERN.test(tokenText)) {
          tokClass = 'tok-type';
        } else {
          var afterIdx = match.index + tokenText.length;
          while (afterIdx < code.length && (code[afterIdx] === ' ' || code[afterIdx] === '\t')) {
            afterIdx++;
          }
          if (code[afterIdx] === '(') {
            tokClass = 'tok-fn';
          }
        }
      }

      var escapedToken = escapeHtml(tokenText);
      out.push(tokClass ? '<span class="' + tokClass + '">' + escapedToken + '</span>' : escapedToken);
      lastIndex = TOKEN_RE.lastIndex;
    }

    if (lastIndex < code.length) {
      out.push(escapeHtml(code.slice(lastIndex)));
    }
    return out.join('');
  }

  /**
   * Escapes raw plain text and safely highlights active search tokens with <mark>
   * BEFORE HTML escaping so entities like &lt; or &#39; are never split.
   */
  function renderHighlightedText(rawText, enableHighlight) {
    var text = rawText == null ? '' : String(rawText);
    var re = enableHighlight ? state.searchHighlightRe : null;
    if (!re || text === '') {
      return escapeHtml(text);
    }

    var out = [];
    var lastIndex = 0;
    var match;

    re.lastIndex = 0;
    while ((match = re.exec(text)) !== null) {
      if (match[0].length === 0) {
        re.lastIndex++;
        continue;
      }
      if (match.index > lastIndex) {
        out.push(escapeHtml(text.slice(lastIndex, match.index)));
      }
      out.push('<mark class="search-hit">' + escapeHtml(match[0]) + '</mark>');
      lastIndex = re.lastIndex;
    }

    if (lastIndex < text.length) {
      out.push(escapeHtml(text.slice(lastIndex)));
    }
    return out.join('');
  }

  function renderGlossaryText(rawText, enableHighlight) {
    var text = rawText == null ? '' : String(rawText);
    var re = /\[\[([^\[\]]+)\]\]/g;
    var out = [];
    var lastIndex = 0;
    var match;

    while ((match = re.exec(text)) !== null) {
      if (match.index > lastIndex) {
        out.push(renderHighlightedText(text.slice(lastIndex, match.index), enableHighlight));
      }
      var termKey = match[1].trim();
      var escapedKey = escapeHtml(termKey);
      var displayHtml = renderHighlightedText(termKey, enableHighlight);
      if (Object.prototype.hasOwnProperty.call(data.glossary, termKey)) {
        out.push(
          '<button type="button" class="glossary-term" data-term="' + escapedKey + '">' +
            displayHtml + '</button>'
        );
      } else {
        out.push(displayHtml);
      }
      lastIndex = re.lastIndex;
    }

    if (lastIndex < text.length) {
      out.push(renderHighlightedText(text.slice(lastIndex), enableHighlight));
    }
    return out.join('');
  }

  /* ========================================================================
     Component Renderers
     ======================================================================== */

  function renderFormulaBox(formula) {
    if (!formula || (!formula.expression && !formula.note)) {
      return '';
    }
    var matrixHtml = '';
    if (Array.isArray(formula.matrix) && formula.matrix.length > 0) {
      var rowsHtml = formula.matrix.map(function (row) {
        var cells = row.map(function (cell) {
          return '<td>' + escapeHtml(cell) + '</td>';
        }).join('');
        return '<tr>' + cells + '</tr>';
      }).join('');
      matrixHtml = '<div class="formula-matrix-wrap"><table class="formula-matrix" aria-label="内部の4x4行列">' + rowsHtml + '</table></div>';
    }

    return (
      '<div class="formula-box">' +
      '<h4 class="formula-title">内部の計算式</h4>' +
      (formula.expression ? '<pre class="formula-expr">' + renderHighlightedText(formula.expression, true) + '</pre>' : '') +
      matrixHtml +
      (formula.note ? '<p class="formula-note">' + renderGlossaryText(formula.note, true) + '</p>' : '') +
      '</div>'
    );
  }

  function renderCodeBlock(id, codeObj, overrideKey) {
    if (!codeObj || typeof codeObj !== 'object') {
      return '';
    }
    var available = CODE_KEYS.filter(function (k) {
      return codeObj[k] && typeof codeObj[k].snippet === 'string' && codeObj[k].snippet.length > 0;
    });
    if (available.length === 0) {
      return '';
    }

    available.forEach(function (k) {
      codeRegistry[id + ':' + k] = codeObj[k].snippet;
    });

    var isIdentical =
      available.length === 2 &&
      codeObj.dx11.snippet.trim() === codeObj.dx12.snippet.trim();

    var headerLeftHtml;
    var activeKey;

    if (isIdentical || available.length === 1) {
      activeKey = available[0];
      var singleTitle = isIdentical ? 'C++（DirectX 11 / 12 共通）' : (codeObj[activeKey].label || activeKey.toUpperCase());
      headerLeftHtml = '<span class="code-single-label">' + escapeHtml(singleTitle) + '</span>';
    } else {
      var preferred = (state.dxVersion === 'dx11' || state.dxVersion === 'dx12') ? state.dxVersion : 'dx11';
      activeKey = overrideKey && available.indexOf(overrideKey) !== -1
        ? overrideKey
        : (available.indexOf(preferred) !== -1 ? preferred : available[0]);

      headerLeftHtml =
        '<div class="code-tabs" role="tablist">' +
        available.map(function (k) {
          var isActive = k === activeKey;
          var label = codeObj[k].label || k.toUpperCase();
          return (
            '<button type="button" class="code-tab' + (isActive ? ' active' : '') +
            '" role="tab" aria-selected="' + (isActive ? 'true' : 'false') +
            '" data-code-key="' + escapeHtml(k) +
            '" data-code-id="' + escapeHtml(id) + '">' +
            escapeHtml(label) + '</button>'
          );
        }).join('') +
        '</div>';
    }

    return (
      '<div class="code-block-wrapper" data-code-wrapper="' + escapeHtml(id) + '">' +
      '<div class="code-block-header">' +
      headerLeftHtml +
      '<button type="button" class="copy-btn" data-copy-id="' + escapeHtml(id) +
      '" data-copy-key="' + escapeHtml(activeKey) + '">コピー</button>' +
      '</div>' +
      '<pre class="code-pre"><code class="code-body">' +
      highlightCode(codeObj[activeKey].snippet) +
      '</code></pre></div>'
    );
  }

  function renderTermChips(terms) {
    if (!Array.isArray(terms) || terms.length === 0) {
      return '';
    }
    var valid = terms.filter(function (t) {
      return Object.prototype.hasOwnProperty.call(data.glossary, t);
    });
    if (valid.length === 0) {
      return '';
    }
    var chips = valid.map(function (t) {
      var escaped = escapeHtml(t);
      return '<button type="button" class="term-chip" data-term="' + escaped + '">' + escaped + '</button>';
    }).join('');
    return '<div class="term-chips" aria-label="関連用語">' + chips + '</div>';
  }

  function renderRelatedLinks(related) {
    if (!Array.isArray(related) || related.length === 0) {
      return '';
    }
    var valid = related.filter(function (rel) {
      return rel && rel.id && itemById[rel.id];
    });
    if (valid.length === 0) {
      return '';
    }
    var buttons = valid.map(function (rel) {
      var target = itemById[rel.id];
      var label = rel.label || target.title;
      return (
        '<button type="button" class="related-link" data-related-id="' + escapeHtml(rel.id) + '">' +
        renderHighlightedText(label, true) + '</button>'
      );
    }).join('');
    return (
      '<div class="related-links" aria-label="関連する関数">' +
      '<span class="related-links-label">関連する関数：</span>' + buttons + '</div>'
    );
  }

  function renderCard(item) {
    var badgeCls = item.group === 'dxmath' ? 'dxmath' : 'dx-both';
    var docLink = item.docUrl && /^https?:\/\//i.test(item.docUrl)
      ? '<div class="ref-doc-row"><a class="ref-doc-link" href="' + escapeHtml(item.docUrl) +
        '" target="_blank" rel="noopener noreferrer">Microsoft Learn 公式ページ ↗</a></div>'
      : '';

    var paramsHtml = '';
    if (Array.isArray(item.params) && item.params.length > 0) {
      paramsHtml =
        '<div class="card-section"><h4 class="card-section-title">主な引数</h4><ul class="param-list">' +
        item.params.map(function (p) {
          return (
            '<li><code class="param-name">' + renderHighlightedText(p.name, true) +
            '</code><span class="param-desc">' + renderGlossaryText(p.desc, true) + '</span></li>'
          );
        }).join('') +
        '</ul></div>';
    }

    return (
      '<article class="ref-card" id="card-' + escapeHtml(item.id) + '" data-item-id="' + escapeHtml(item.id) + '">' +
      '<header class="ref-card-header">' +
      '<div class="ref-card-title-row">' +
      '<span class="ref-badge ' + badgeCls + '">' + escapeHtml(item.badge || '') + '</span>' +
      '<span class="ref-badge">' + escapeHtml(item.categoryLabel || '') + '</span>' +
      '</div>' +
      '<h3 class="ref-card-title">' + renderHighlightedText(item.title, true) + '</h3>' +
      (item.signature ? '<code class="ref-signature">' + renderHighlightedText(item.signature, true) + '</code>' : '') +
      docLink +
      '</header>' +
      '<div class="one-liner-box"><strong>一言でいうと？</strong> ' + renderGlossaryText(item.oneLiner, true) + '</div>' +
      renderFormulaBox(item.formula) +
      (item.explanation ? '<div class="card-section"><h4 class="card-section-title">やさしい解説</h4><p>' + renderGlossaryText(item.explanation, true) + '</p></div>' : '') +
      paramsHtml +
      renderCodeBlock(item.id, item.code, state.codeOverrides[item.id]) +
      (item.tips ? '<div class="tips-box"><strong>つまずき防止ポイント：</strong>' + renderGlossaryText(item.tips, true) + '</div>' : '') +
      renderTermChips(item.terms) +
      renderRelatedLinks(item.related) +
      '</article>'
    );
  }

  /* ========================================================================
     Search Indexing & Version Filter Scaffold
     ======================================================================== */

  function buildSearchHaystack(item) {
    var parts = [
      item.title,
      item.signature,
      item.categoryLabel,
      item.badge,
      item.oneLiner,
      item.explanation,
      item.tips
    ];
    if (item.formula) {
      parts.push(item.formula.expression, item.formula.note);
    }
    [item.keywords, item.terms].forEach(function (arr) {
      if (Array.isArray(arr) && arr.length > 0) {
        parts.push(arr.join(' '));
      }
    });
    if (Array.isArray(item.related)) {
      parts.push(item.related.map(function (r) { return r.label || ''; }).join(' '));
    }
    if (item.code && typeof item.code === 'object') {
      CODE_KEYS.forEach(function (k) {
        if (item.code[k] && item.code[k].snippet) {
          parts.push(item.code[k].snippet);
        }
      });
    }
    return parts.filter(function (p) {
      return typeof p === 'string' && p.length > 0;
    }).join('\n').toLowerCase();
  }

  function buildSearchIndex() {
    itemById = Object.create(null);
    searchIndex = data.functions.map(function (item) {
      if (item && item.id) {
        itemById[item.id] = item;
      }
      return buildSearchHaystack(item);
    });
  }

  function compileHighlightRegex(tokens) {
    if (!tokens || tokens.length === 0) {
      return null;
    }
    var pattern = tokens
      .slice()
      .sort(function (a, b) { return b.length - a.length; })
      .map(escapeRegExp)
      .filter(Boolean)
      .join('|');
    return pattern ? new RegExp(pattern, 'gi') : null;
  }

  /**
   * Future DX11 / DX12 toggle scaffold: filters by state.dxVersion.
   */
  function filterByVersion(item) {
    if (state.dxVersion === 'all') {
      return true;
    }
    return Array.isArray(item.versions) && item.versions.indexOf(state.dxVersion) !== -1;
  }

  function filterData(query) {
    var trimmed = query.trim().toLowerCase();
    var tokens = trimmed ? trimmed.split(/[\s\u3000]+/).filter(Boolean) : [];
    state.searchHighlightRe = compileHighlightRegex(tokens);

    var matched = [];
    for (var i = 0; i < data.functions.length; i++) {
      var item = data.functions[i];
      if (!filterByVersion(item)) {
        continue;
      }
      if (tokens.length > 0) {
        var hay = searchIndex[i];
        var ok = true;
        for (var j = 0; j < tokens.length; j++) {
          if (hay.indexOf(tokens[j]) === -1) {
            ok = false;
            break;
          }
        }
        if (!ok) {
          continue;
        }
      }
      matched.push(item);
    }

    state.filteredByGroup = {
      all: matched,
      dxmath: matched.filter(function (it) { return it.group === 'dxmath'; }),
      directx: matched.filter(function (it) { return it.group === 'directx'; })
    };
  }

  /* ========================================================================
     View Rendering & State Transitions
     ======================================================================== */

  function renderSearchSuggestions() {
    if (!dom.searchSuggestions) {
      return;
    }
    var current = state.searchQuery.trim().toLowerCase();
    var existing = dom.searchSuggestions.querySelectorAll('.suggestion-chip');
    if (existing.length === QUICK_SEARCH_TERMS.length) {
      for (var i = 0; i < existing.length; i++) {
        var termVal = existing[i].getAttribute('data-suggest-query') || '';
        setToggleState(existing[i], current !== '' && current === termVal.toLowerCase());
      }
      return;
    }

    var chips = QUICK_SEARCH_TERMS.map(function (term) {
      var isActive = current !== '' && current === term.toLowerCase();
      return (
        '<button type="button" class="suggestion-chip' + (isActive ? ' active' : '') +
        '" data-suggest-query="' + escapeHtml(term) + '" aria-pressed="' +
        (isActive ? 'true' : 'false') + '">' + escapeHtml(term) + '</button>'
      );
    }).join('');
    dom.searchSuggestions.innerHTML =
      '<span class="search-suggestions-label">よく検索されるワード：</span>' + chips;
  }

  function renderSearchUI() {
    var isSearching = state.searchQuery.trim().length > 0;
    var totalHits = (state.filteredByGroup.all || []).length;

    GROUPS.forEach(function (g) {
      if (dom.groupCounts[g]) {
        dom.groupCounts[g].textContent = String((state.filteredByGroup[g] || []).length);
      }
    });

    dom.searchStatus.textContent = isSearching ? totalHits + '件ヒット' : '/';
    dom.searchClear.hidden = !isSearching;

    var showCross =
      isSearching &&
      state.activeGroup !== 'all' &&
      totalHits > (state.filteredByGroup[state.activeGroup] || []).length;

    if (showCross) {
      var buttons = GROUPS.filter(function (g) {
        return g !== state.activeGroup && (state.filteredByGroup[g] || []).length > 0;
      }).map(function (g) {
        return (
          '<button type="button" class="cross-tab-btn" data-switch-group="' +
          escapeHtml(g) + '">' + escapeHtml(GROUP_LABELS[g]) +
          ' (' + state.filteredByGroup[g].length + '件)</button>'
        );
      });
      dom.searchCrossBanner.hidden = false;
      dom.searchCrossBanner.innerHTML = '<span>他の分類にも一致があります：</span>' + buttons.join('');
    } else {
      dom.searchCrossBanner.hidden = true;
      dom.searchCrossBanner.innerHTML = '';
    }
  }

  function renderSidebar() {
    var items = state.filteredByGroup[state.activeGroup] || [];
    if (items.length === 0) {
      dom.sidebarNav.innerHTML = '<p class="sidebar-group-title">一致する関数がありません</p>';
      return;
    }

    var groups = [];
    var groupMap = Object.create(null);
    items.forEach(function (item) {
      var label = item.categoryLabel || 'その他';
      if (!groupMap[label]) {
        groupMap[label] = { label: label, items: [] };
        groups.push(groupMap[label]);
      }
      groupMap[label].items.push(item);
    });

    if (!items.some(function (it) { return it.id === state.activeSidebarId; })) {
      state.activeSidebarId = items[0].id;
    }

    dom.sidebarNav.innerHTML = groups.map(function (group) {
      var links = group.items.map(function (item) {
        var isActive = item.id === state.activeSidebarId;
        return (
          '<a href="#card-' + escapeHtml(item.id) + '" class="sidebar-link' +
          (isActive ? ' active' : '') + '"' +
          (isActive ? ' aria-current="location"' : '') +
          ' data-target-id="' + escapeHtml(item.id) + '">' +
          escapeHtml(item.title) + '</a>'
        );
      }).join('');
      return (
        '<div class="sidebar-group">' +
        '<div class="sidebar-group-title">' + escapeHtml(group.label) + '</div>' +
        links + '</div>'
      );
    }).join('');
  }

  function renderContentList() {
    codeRegistry = Object.create(null);
    var items = state.filteredByGroup[state.activeGroup] || [];
    if (items.length === 0) {
      dom.contentList.innerHTML = '';
      dom.emptyState.hidden = false;
      dom.emptyState.innerHTML =
        '<h3>「' + escapeHtml(state.searchQuery.trim()) + '」に一致する関数が見つかりませんでした</h3>' +
        '<p>検索キーワードを短くするか、「すべて」タブへ切り替えてご確認ください。</p>' +
        '<button type="button" class="empty-reset-btn" id="empty-reset-btn">検索をリセット</button>';
      return;
    }

    dom.emptyState.hidden = true;
    dom.emptyState.innerHTML = '';
    dom.contentList.innerHTML = items.map(renderCard).join('');
  }

  function renderAllViews() {
    renderSearchSuggestions();
    renderSearchUI();
    renderSidebar();
    renderContentList();
  }

  function switchGroup(group) {
    if (GROUPS.indexOf(group) === -1) {
      return;
    }
    state.activeGroup = group;
    dom.tabButtons.forEach(function (btn) {
      setToggleState(btn, btn.getAttribute('data-group') === group, 'aria-selected');
    });
    renderSearchUI();
    renderSidebar();
    renderContentList();
  }

  /**
   * Future DX11 / DX12 toggle scaffold ('all' | 'dx11' | 'dx12').
   */
  function setDxVersion(version) {
    if (version !== 'all' && version !== 'dx11' && version !== 'dx12') {
      return;
    }
    state.dxVersion = version;
    state.codeOverrides = Object.create(null);
    if (dom.versionSlotButtons) {
      dom.versionSlotButtons.forEach(function (btn) {
        setToggleState(btn, btn.getAttribute('data-dx-version') === version);
      });
    }
    filterData(state.searchQuery);
    renderAllViews();
  }

  function handleSearchChange(newValue) {
    state.searchQuery = newValue;
    filterData(state.searchQuery);
    renderAllViews();
  }

  function clearSearch(shouldFocus) {
    dom.searchInput.value = '';
    handleSearchChange('');
    if (shouldFocus) {
      dom.searchInput.focus();
    }
  }

  function focusSearchInput() {
    dom.searchInput.focus();
    dom.searchInput.select();
  }

  function syncActiveSidebarLink(targetId) {
    state.activeSidebarId = targetId;
    var allLinks = dom.sidebarNav.querySelectorAll('.sidebar-link');
    for (var i = 0; i < allLinks.length; i++) {
      var isActive = allLinks[i].getAttribute('data-target-id') === targetId;
      allLinks[i].classList.toggle('active', isActive);
      if (isActive) {
        allLinks[i].setAttribute('aria-current', 'location');
      } else {
        allLinks[i].removeAttribute('aria-current');
      }
    }
  }

  function jumpToFunction(targetId) {
    if (!itemById[targetId]) {
      return;
    }
    var visible = (state.filteredByGroup[state.activeGroup] || []).some(function (it) {
      return it.id === targetId;
    });
    if (!visible) {
      var visibleInAll = (state.filteredByGroup.all || []).some(function (it) {
        return it.id === targetId;
      });
      if (!visibleInAll && state.searchQuery.trim() !== '') {
        dom.searchInput.value = '';
        state.searchQuery = '';
        filterData('');
      }
      state.activeSidebarId = targetId;
      switchGroup('all');
      renderSearchSuggestions();
    } else {
      syncActiveSidebarLink(targetId);
    }

    closeMobileDrawer();
    var cardEl = document.getElementById('card-' + targetId);
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (lastHighlightedCard && lastHighlightedCard !== cardEl) {
        lastHighlightedCard.classList.remove('jump-highlight');
      }
      cardEl.classList.add('jump-highlight');
      lastHighlightedCard = cardEl;
      if (jumpHighlightTimer) {
        clearTimeout(jumpHighlightTimer);
      }
      jumpHighlightTimer = setTimeout(function () {
        cardEl.classList.remove('jump-highlight');
        if (lastHighlightedCard === cardEl) {
          lastHighlightedCard = null;
        }
      }, 1600);
    }
  }

  function openMobileDrawer() {
    dom.sidebar.classList.add('open');
    dom.sidebarBackdrop.classList.add('open');
    dom.mobileMenuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    dom.sidebar.classList.remove('open');
    dom.sidebarBackdrop.classList.remove('open');
    dom.mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add('visible');
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      dom.toast.classList.remove('visible');
    }, 2000);
  }

  function fallbackCopyText(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyToClipboard(text, btn) {
    var markCopied = function () {
      btn.textContent = 'コピー済 ✓';
      btn.classList.add('copied');
      var prevTimer = copyTimers.get(btn);
      if (prevTimer) {
        clearTimeout(prevTimer);
      }
      copyTimers.set(btn, setTimeout(function () {
        btn.textContent = 'コピー';
        btn.classList.remove('copied');
      }, 1800));
      showToast('コードをコピーしました');
    };

    if (
      window.isSecureContext &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      navigator.clipboard.writeText(text).then(markCopied, function () {
        if (fallbackCopyText(text)) {
          markCopied();
        } else {
          showToast('コピーに失敗しました');
        }
      });
    } else if (fallbackCopyText(text)) {
      markCopied();
    } else {
      showToast('コピーに失敗しました');
    }
  }

  function openGlossaryPopover(termKey, triggerEl) {
    var entry = Object.prototype.hasOwnProperty.call(data.glossary, termKey)
      ? data.glossary[termKey]
      : null;
    if (!entry) {
      return;
    }

    dom.glossaryTitle.textContent = (entry.term || termKey) + (entry.reading ? '（' + entry.reading + '）' : '');
    dom.glossaryShort.textContent = entry.short || '';
    dom.glossaryDetail.textContent = entry.detail || '';

    dom.glossaryPopover.hidden = false;
    dom.glossaryPopover.classList.add('visible');

    var margin = 12;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var rect = triggerEl.getBoundingClientRect();
    var popRect = dom.glossaryPopover.getBoundingClientRect();
    var popW = popRect.width || 340;
    var popH = popRect.height || 180;

    var left = Math.max(margin, Math.min(rect.left, vw - popW - margin));
    var top = rect.bottom + 8;
    if (top + popH > vh - margin) {
      var aboveTop = rect.top - popH - 8;
      top = aboveTop >= margin ? aboveTop : Math.max(margin, vh - popH - margin);
    }

    dom.glossaryPopover.style.left = Math.round(left) + 'px';
    dom.glossaryPopover.style.top = Math.round(top) + 'px';
  }

  function closeGlossaryPopover() {
    if (!dom.glossaryPopover.hidden) {
      dom.glossaryPopover.classList.remove('visible');
      dom.glossaryPopover.hidden = true;
    }
  }

  function handleCodeTabClick(btn) {
    var id = btn.getAttribute('data-code-id');
    var codeKey = btn.getAttribute('data-code-key');
    if (!id || !codeKey) {
      return;
    }
    var rawSnippet = codeRegistry[id + ':' + codeKey];
    if (typeof rawSnippet !== 'string') {
      return;
    }

    state.codeOverrides[id] = codeKey;
    var wrapper = btn.closest('.code-block-wrapper');
    if (!wrapper) {
      return;
    }
    var siblingTabs = wrapper.querySelectorAll('.code-tab');
    for (var i = 0; i < siblingTabs.length; i++) {
      setToggleState(siblingTabs[i], siblingTabs[i] === btn, 'aria-selected');
    }

    var copyBtn = wrapper.querySelector('.copy-btn');
    if (copyBtn) {
      copyBtn.setAttribute('data-copy-key', codeKey);
    }

    var codeBody = wrapper.querySelector('.code-body');
    if (codeBody) {
      codeBody.innerHTML = highlightCode(rawSnippet);
    }
  }

  /* ========================================================================
     Event Binding & Initialization
     ======================================================================== */

  function cacheDom() {
    dom.searchInput = document.getElementById('search-input');
    dom.searchClear = document.getElementById('search-clear');
    dom.searchStatus = document.getElementById('search-status');
    dom.versionSwitchSlot = document.getElementById('version-switch-slot');
    dom.versionSlotButtons = Array.prototype.slice.call(
      document.querySelectorAll('#version-switch-slot button[data-dx-version]')
    );
    dom.mobileMenuBtn = document.getElementById('mobile-menu-btn');
    dom.sidebar = document.getElementById('sidebar');
    dom.sidebarBackdrop = document.getElementById('sidebar-backdrop');
    dom.sidebarNav = document.getElementById('sidebar-nav');
    dom.mainTabs = document.getElementById('main-tabs');
    dom.tabButtons = Array.prototype.slice.call(
      document.querySelectorAll('#main-tabs button[data-group]')
    );
    dom.groupCounts = {
      all: document.querySelector('[data-group-count="all"]'),
      dxmath: document.querySelector('[data-group-count="dxmath"]'),
      directx: document.querySelector('[data-group-count="directx"]')
    };
    dom.searchSuggestions = document.getElementById('search-suggestions');
    dom.searchCrossBanner = document.getElementById('search-cross-banner');
    dom.contentList = document.getElementById('content-list');
    dom.emptyState = document.getElementById('empty-state');
    dom.glossaryPopover = document.getElementById('glossary-popover');
    dom.glossaryTitle = document.getElementById('glossary-title');
    dom.glossaryShort = document.getElementById('glossary-short');
    dom.glossaryDetail = document.getElementById('glossary-detail');
    dom.glossaryClose = document.getElementById('glossary-close');
    dom.toast = document.getElementById('toast');
  }

  function bindSearchEvents() {
    dom.searchInput.addEventListener('input', function () {
      handleSearchChange(dom.searchInput.value);
    });

    dom.searchClear.addEventListener('click', function () {
      clearSearch(true);
    });

    dom.emptyState.addEventListener('click', function (e) {
      if (e.target.closest('#empty-reset-btn')) {
        clearSearch(true);
      }
    });

    if (dom.searchSuggestions) {
      dom.searchSuggestions.addEventListener('click', function (e) {
        var chip = e.target.closest('.suggestion-chip[data-suggest-query]');
        if (!chip) {
          return;
        }
        var q = chip.getAttribute('data-suggest-query') || '';
        if (state.searchQuery.trim().toLowerCase() === q.toLowerCase()) {
          clearSearch(false);
          return;
        }
        dom.searchInput.value = q;
        handleSearchChange(q);
        if ((state.filteredByGroup[state.activeGroup] || []).length === 0) {
          switchGroup('all');
        }
      });
    }
  }

  function bindNavigationEvents() {
    dom.mainTabs.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-group]');
      if (btn) {
        switchGroup(btn.getAttribute('data-group'));
      }
    });

    dom.searchCrossBanner.addEventListener('click', function (e) {
      var btn = e.target.closest('.cross-tab-btn[data-switch-group]');
      if (btn) {
        switchGroup(btn.getAttribute('data-switch-group'));
      }
    });

    dom.mobileMenuBtn.addEventListener('click', function () {
      if (dom.sidebar.classList.contains('open')) {
        closeMobileDrawer();
      } else {
        openMobileDrawer();
      }
    });

    dom.sidebarBackdrop.addEventListener('click', closeMobileDrawer);

    dom.sidebarNav.addEventListener('click', function (e) {
      var link = e.target.closest('.sidebar-link[data-target-id]');
      if (!link) {
        return;
      }
      e.preventDefault();
      var targetId = link.getAttribute('data-target-id');
      syncActiveSidebarLink(targetId);
      closeMobileDrawer();
      var cardEl = document.getElementById('card-' + targetId);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  function bindGlobalEvents() {
    document.addEventListener('click', function (e) {
      var codeTab = e.target.closest('.code-tab[data-code-id]');
      if (codeTab) {
        handleCodeTabClick(codeTab);
        return;
      }

      var copyBtn = e.target.closest('.copy-btn[data-copy-id]');
      if (copyBtn) {
        var id = copyBtn.getAttribute('data-copy-id');
        var key = copyBtn.getAttribute('data-copy-key');
        var snippet = codeRegistry[id + ':' + key];
        if (typeof snippet === 'string') {
          copyToClipboard(snippet, copyBtn);
        }
        return;
      }

      var relatedBtn = e.target.closest('.related-link[data-related-id]');
      if (relatedBtn) {
        jumpToFunction(relatedBtn.getAttribute('data-related-id'));
        return;
      }

      var termTrigger = e.target.closest('.glossary-term[data-term], .term-chip[data-term]');
      if (termTrigger) {
        e.stopPropagation();
        openGlossaryPopover(termTrigger.getAttribute('data-term'), termTrigger);
        return;
      }

      if (!dom.glossaryPopover.hidden && !e.target.closest('#glossary-popover')) {
        closeGlossaryPopover();
      }
    });

    dom.glossaryClose.addEventListener('click', closeGlossaryPopover);

    window.addEventListener('resize', function () {
      if (!dom.glossaryPopover.hidden) {
        closeGlossaryPopover();
      }
      if (window.innerWidth > 900 && dom.sidebar.classList.contains('open')) {
        closeMobileDrawer();
      }
    });

    document.addEventListener('keydown', function (e) {
      var activeEl = document.activeElement;
      var isTyping =
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.tagName === 'SELECT' ||
          activeEl.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        focusSearchInput();
        return;
      }

      if (e.key === '/' && !isTyping && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        focusSearchInput();
        return;
      }

      if (e.key === 'Escape') {
        if (!dom.glossaryPopover.hidden) {
          closeGlossaryPopover();
          return;
        }
        if (dom.sidebar.classList.contains('open')) {
          closeMobileDrawer();
          return;
        }
        if (dom.searchInput.value !== '') {
          clearSearch(false);
        }
      }
    });
  }

  function init() {
    var dxData = window.DX_DATA || {};
    data.glossary = dxData.glossary && typeof dxData.glossary === 'object' ? dxData.glossary : {};
    data.functions = Array.isArray(dxData.functions) ? dxData.functions : [];

    cacheDom();
    buildSearchIndex();
    filterData('');
    renderAllViews();
    bindSearchEvents();
    bindNavigationEvents();
    bindGlobalEvents();

    // 将来のバージョン切り替えボタン接続用API（型のみ公開）
    window.DX_APP = {
      setDxVersion: setDxVersion,
      getDxVersion: function () { return state.dxVersion; }
    };
  }

  document.addEventListener('DOMContentLoaded', init);
})();
