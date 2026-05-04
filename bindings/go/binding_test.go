package tree_sitter_glurr_test

import (
	"testing"

	tree_sitter "github.com/smacker/go-tree-sitter"
	"github.com/tree-sitter/tree-sitter-glurr"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_glurr.Language())
	if language == nil {
		t.Errorf("Error loading Glurr grammar")
	}
}
