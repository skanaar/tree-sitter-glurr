module.exports = grammar({
  name: 'glurr',

  extras: $ => [/\s+/],

  rules: {
    source_file: $ => repeat($._item),

    _item: $ => choice(
      $.definition,
      $.var_declaration,
      $.block,
      $.comment,
      $.number,
      $.end_definition,
      $.word,
    ),

    // def word-name { body } ;
    definition: $ => seq(
      'def',
      field('name', $.word),
    ),

    // var word-name
    var_declaration: $ => seq(
      'var',
      field('name', $.word),
    ),

    // { ... }
    block: $ => seq('{', repeat($._item), '}'),

    // ( ... ) — used for both comments and stack-effect annotations
    comment: $ => token(seq('(', /[^)]*/, ')')),

    // Integers and floats, optionally negative.
    // No explicit prec — maximal munch makes word win for "2dup" (4 chars > 1),
    // and declaration order (number before word) breaks ties for "2.5" (3 = 3).
    number: $ => token(/-?[0-9]+(\.[0-9]+)?/),

    // ; ends a definition
    end_definition: $ => ';',

    // Everything else: identifiers, operators, special chars (>§, §>, @, !, etc.)
    word: $ => token(/[^\s(){};]+/),
  },
});
