<script>
import cs from 'cupparis-primevue';
import { Editor, EditorContent } from '@tiptap/vue-3';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import { TextStyle, FontFamily } from '@tiptap/extension-text-style';
import RulesErrors from '@templates/widgets/RulesErrors.vue';

/** Whitelist font (toolbar: showFontFamily: true nel campo). */
const FONT_FAMILIES = [
    { label: 'Predefinito', value: '' },
    { label: 'Sans-serif', value: 'Arial, Helvetica, sans-serif' },
    { label: 'Serif', value: 'Georgia, "Times New Roman", Times, serif' },
    { label: 'Monospace', value: '"Courier New", Courier, monospace' },
];

const HEADING_LEVELS = [
    { level: 1, label: 'H1', title: 'Titolo 1' },
    { level: 2, label: 'H2', title: 'Titolo 2' },
    { level: 3, label: 'H3', title: 'Titolo 3' },
    { level: 4, label: 'H4', title: 'Titolo 4' },
];

const TEXT_ALIGNS = [
    { value: 'left', icon: 'fa-align-left', title: 'Allinea a sinistra' },
    { value: 'center', icon: 'fa-align-center', title: 'Allinea al centro' },
    { value: 'right', icon: 'fa-align-right', title: 'Allinea a destra' },
    { value: 'justify', icon: 'fa-align-justify', title: 'Giustifica' },
];

export default {
    name: 'w-tiptap',
    extends: cs.wBase,
    components: { EditorContent, RulesErrors },
    data() {
        return {
            editor: null,
            showHtmlSource: false,
            htmlSourceDraft: '',
            editorTick: 0,
            headingLevels: HEADING_LEVELS,
            textAligns: TEXT_ALIGNS,
            fontFamilies: FONT_FAMILIES,
            showFontFamily: false
        };
    },
    computed: {
        showFontFamilySelect() {
            return Boolean(this.showFontFamily);
        },
        currentFontFamily() {
            this.editorTick;

            if (!this.editor) {
                return '';
            }

            return this.editor.getAttributes('textStyle').fontFamily || '';
        },
    },
    mounted() {
        this.editor = new Editor({
            content: this.value || '',
            extensions: [
                StarterKit.configure({
                    heading: { levels: [1, 2, 3, 4] },
                }),
                Underline,
                TextStyle,
                FontFamily.configure({
                    types: ['textStyle'],
                }),
                TextAlign.configure({
                    types: ['heading', 'paragraph'],
                }),
                Link.configure({
                    openOnClick: false,
                    HTMLAttributes: { rel: 'noopener noreferrer' },
                }),
            ],
            editorProps: {
                attributes: {
                    class: 'tiptap-editor-content',
                    'data-placeholder': this.placeholder || '',
                },
            },
            onUpdate: ({ editor }) => {
                if (this.showHtmlSource) {
                    return;
                }
                this.value = this.normalizeHtml(editor.getHTML());
                this.change();
            },
            onSelectionUpdate: () => {
                this.editorTick++;
            },
            onTransaction: () => {
                this.editorTick++;
            },
        });
    },
    beforeUnmount() {
        this.editor?.destroy();
    },
    watch: {
        value(newVal) {
            if (!this.editor || this.showHtmlSource) {
                return;
            }
            const current = this.editor.getHTML();
            const normalized = this.normalizeHtml(newVal || '');
            if (normalized !== this.normalizeHtml(current)) {
                this.editor.commands.setContent(normalized, { emitUpdate: false });
            }
        },
    },
    methods: {
        normalizeHtml(html) {
            if (!html || html === '<p></p>') {
                return '';
            }
            return html
                .replace(/&nbsp;/g, ' ')
                .replace(/<p>\s*<\/p>/g, '');
        },
        toolbarAction(action) {
            if (!this.editor) {
                return;
            }
            action();
            this.editor.commands.focus();
        },
        setLink() {
            if (!this.editor) {
                return;
            }
            const previousUrl = this.editor.getAttributes('link').href || '';
            const url = window.prompt('Inserisci URL', previousUrl);
            if (url === null) {
                return;
            }
            if (url === '') {
                this.toolbarAction(() => {
                    this.editor.chain().focus().extendMarkRange('link').unsetLink().run();
                });
                return;
            }
            this.toolbarAction(() => {
                this.editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
            });
        },
        setTextAlign(align) {
            this.toolbarAction(() => {
                this.editor.chain().focus().setTextAlign(align).run();
            });
        },
        setFontFamily(fontFamily) {
            this.toolbarAction(() => {
                if (!fontFamily) {
                    this.editor.chain().focus().unsetFontFamily().run();
                    return;
                }
                this.editor.chain().focus().setFontFamily(fontFamily).run();
            });
        },
        onFontFamilyChange(event) {
            this.setFontFamily(event.target.value);
        },
        openHtmlSource() {
            if (!this.editor) {
                return;
            }
            this.htmlSourceDraft = this.editor.getHTML();
            this.showHtmlSource = true;
        },
        applyHtmlSource() {
            if (!this.editor) {
                return;
            }
            this.editor.commands.setContent(this.htmlSourceDraft || '', { emitUpdate: false });
            this.value = this.normalizeHtml(this.editor.getHTML());
            this.change();
            this.showHtmlSource = false;
        },
        cancelHtmlSource() {
            this.showHtmlSource = false;
        },
        isActive(name, attrs) {
            return this.editor?.isActive(name, attrs) ?? false;
        },
        isTextAlignActive(align) {
            return this.editor?.isActive({ textAlign: align }) ?? false;
        },
    },
};
</script>

<template>
    <span class="w-tiptap">
        <input type="hidden" :name="name" v-model="value" />

        <div v-if="editor" class="w-tiptap-shell">
            <div class="w-tiptap-toolbar">
                <div class="w-tiptap-group">
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        title="Annulla"
                        :disabled="showHtmlSource || !editor.can().undo()"
                        @click="toolbarAction(() => editor.chain().focus().undo().run())"
                    >
                        <i class="fas fa-undo"></i>
                    </button>
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        title="Ripeti"
                        :disabled="showHtmlSource || !editor.can().redo()"
                        @click="toolbarAction(() => editor.chain().focus().redo().run())"
                    >
                        <i class="fas fa-redo"></i>
                    </button>
                </div>

                <div class="w-tiptap-separator"></div>

                <div class="w-tiptap-group">
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        :class="{ 'is-active': isActive('bold') }"
                        title="Grassetto"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().toggleBold().run())"
                    >
                        <i class="fas fa-bold"></i>
                    </button>
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        :class="{ 'is-active': isActive('italic') }"
                        title="Corsivo"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().toggleItalic().run())"
                    >
                        <i class="fas fa-italic"></i>
                    </button>
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        :class="{ 'is-active': isActive('underline') }"
                        title="Sottolineato"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().toggleUnderline().run())"
                    >
                        <i class="fas fa-underline"></i>
                    </button>
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        :class="{ 'is-active': isActive('strike') }"
                        title="Barrato"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().toggleStrike().run())"
                    >
                        <i class="fas fa-strikethrough"></i>
                    </button>
                </div>

                <template v-if="showFontFamilySelect">
                    <div class="w-tiptap-separator"></div>

                    <div class="w-tiptap-group">
                        <select
                            class="w-tiptap-select"
                            aria-label="Font"
                            title="Font"
                            :value="currentFontFamily"
                            :disabled="showHtmlSource"
                            @change="onFontFamilyChange"
                        >
                            <option
                                v-for="font in fontFamilies"
                                :key="font.value || 'default'"
                                :value="font.value"
                            >
                                {{ font.label }}
                            </option>
                        </select>
                    </div>
                </template>

                <div class="w-tiptap-separator"></div>

                <div class="w-tiptap-group">
                    <button
                        v-for="heading in headingLevels"
                        :key="heading.level"
                        type="button"
                        class="w-tiptap-btn w-tiptap-btn-label"
                        :class="{ 'is-active': isActive('heading', { level: heading.level }) }"
                        :title="heading.title"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().toggleHeading({ level: heading.level }).run())"
                    >
                        {{ heading.label }}
                    </button>
                    <button
                        type="button"
                        class="w-tiptap-btn w-tiptap-btn-label"
                        :class="{ 'is-active': isActive('paragraph') }"
                        title="Paragrafo"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().setParagraph().run())"
                    >
                        P
                    </button>
                </div>

                <div class="w-tiptap-separator"></div>

                <div class="w-tiptap-group">
                    <button
                        v-for="align in textAligns"
                        :key="align.value"
                        type="button"
                        class="w-tiptap-btn"
                        :class="{ 'is-active': isTextAlignActive(align.value) }"
                        :title="align.title"
                        :disabled="showHtmlSource"
                        @click="setTextAlign(align.value)"
                    >
                        <i class="fas" :class="align.icon"></i>
                    </button>
                </div>

                <div class="w-tiptap-separator"></div>

                <div class="w-tiptap-group">
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        :class="{ 'is-active': isActive('bulletList') }"
                        title="Elenco puntato"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().toggleBulletList().run())"
                    >
                        <i class="fas fa-list-ul"></i>
                    </button>
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        :class="{ 'is-active': isActive('orderedList') }"
                        title="Elenco numerato"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().toggleOrderedList().run())"
                    >
                        <i class="fas fa-list-ol"></i>
                    </button>
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        :class="{ 'is-active': isActive('blockquote') }"
                        title="Citazione"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().toggleBlockquote().run())"
                    >
                        <i class="fas fa-quote-right"></i>
                    </button>
                </div>

                <div class="w-tiptap-separator"></div>

                <div class="w-tiptap-group">
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        :class="{ 'is-active': isActive('link') }"
                        title="Link"
                        :disabled="showHtmlSource"
                        @click="setLink"
                    >
                        <i class="fas fa-link"></i>
                    </button>
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        title="Linea orizzontale"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().setHorizontalRule().run())"
                    >
                        <i class="fas fa-minus"></i>
                    </button>
                    <button
                        type="button"
                        class="w-tiptap-btn"
                        title="Rimuovi formattazione"
                        :disabled="showHtmlSource"
                        @click="toolbarAction(() => editor.chain().focus().clearNodes().unsetAllMarks().run())"
                    >
                        <i class="fas fa-eraser"></i>
                    </button>
                    <button
                        type="button"
                        class="w-tiptap-btn w-tiptap-btn-label"
                        :class="{ 'is-active': showHtmlSource }"
                        title="Modifica sorgente HTML"
                        @click="openHtmlSource"
                    >
                        HTML
                    </button>
                </div>
            </div>

            <div v-show="!showHtmlSource" class="w-tiptap-body">
                <EditorContent :editor="editor" />
            </div>

            <div v-show="showHtmlSource" class="w-tiptap-html">
                <textarea
                    v-model="htmlSourceDraft"
                    class="w-tiptap-html-textarea"
                    spellcheck="false"
                    aria-label="Sorgente HTML"
                ></textarea>
                <div class="w-tiptap-html-actions">
                    <button type="button" class="w-tiptap-html-btn w-tiptap-html-btn-primary" @click="applyHtmlSource">
                        Applica
                    </button>
                    <button type="button" class="w-tiptap-html-btn" @click="cancelHtmlSource">
                        Annulla
                    </button>
                </div>
            </div>
        </div>

        <RulesErrors :errors="errors" />
    </span>
</template>

<style scoped>
.w-tiptap-shell {
    border: 1px solid var(--p-content-border-color, #ced4da);
    border-radius: 6px;
    overflow: hidden;
    background: var(--p-content-background, #fff);
}

.w-tiptap-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem;
    padding: 0.5rem;
    border-bottom: 1px solid var(--p-content-border-color, #ced4da);
    background: var(--p-surface-50, #f8f9fa);
}

.w-tiptap-group {
    display: flex;
    align-items: center;
    gap: 0.125rem;
}

.w-tiptap-separator {
    width: 1px;
    height: 1.5rem;
    margin: 0 0.25rem;
    background: var(--p-content-border-color, #ced4da);
}

.w-tiptap-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2rem;
    height: 2rem;
    padding: 0 0.5rem;
    border: 1px solid transparent;
    border-radius: 4px;
    background: transparent;
    color: var(--p-text-color, #495057);
    cursor: pointer;
    font-size: 0.875rem;
    line-height: 1;
    transition: background-color 0.15s, border-color 0.15s, color 0.15s;
}

.w-tiptap-btn:hover:not(:disabled) {
    background: var(--p-surface-100, #e9ecef);
    border-color: var(--p-content-border-color, #ced4da);
}

.w-tiptap-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

.w-tiptap-btn.is-active {
    background: var(--p-primary-100, #dbeafe);
    border-color: var(--p-primary-300, #93c5fd);
    color: var(--p-primary-700, #1d4ed8);
}

.w-tiptap-btn-label {
    min-width: 2.25rem;
    font-weight: 600;
    font-size: 0.75rem;
}

.w-tiptap-select {
    height: 2rem;
    max-width: 9.5rem;
    padding: 0 0.5rem;
    border: 1px solid var(--p-content-border-color, #ced4da);
    border-radius: 4px;
    background: var(--p-content-background, #fff);
    color: var(--p-text-color, #495057);
    font-size: 0.8125rem;
    line-height: 1.25;
    cursor: pointer;
}

.w-tiptap-select:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

.w-tiptap-body {
    min-height: 320px;
}

.w-tiptap-body :deep(.tiptap-editor-content) {
    min-height: 320px;
    padding: 0.75rem 1rem;
    outline: none;
}

.w-tiptap-body :deep(.tiptap-editor-content p) {
    margin: 0.5rem 0;
}

.w-tiptap-body :deep(.tiptap-editor-content p:first-child) {
    margin-top: 0;
}

.w-tiptap-body :deep(.tiptap-editor-content p:last-child) {
    margin-bottom: 0;
}

.w-tiptap-body :deep(.tiptap-editor-content h1) {
    margin: 1.25rem 0 0.5rem;
    font-size: 1.75rem;
    font-weight: 700;
    line-height: 1.25;
}

.w-tiptap-body :deep(.tiptap-editor-content h2) {
    margin: 1rem 0 0.5rem;
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.3;
}

.w-tiptap-body :deep(.tiptap-editor-content h3) {
    margin: 0.75rem 0 0.5rem;
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.3;
}

.w-tiptap-body :deep(.tiptap-editor-content h4) {
    margin: 0.75rem 0 0.5rem;
    font-size: 1.125rem;
    font-weight: 600;
    line-height: 1.35;
}

.w-tiptap-body :deep(.tiptap-editor-content ul),
.w-tiptap-body :deep(.tiptap-editor-content ol) {
    margin: 0.5rem 0;
    padding-left: 1.5rem;
}

.w-tiptap-body :deep(.tiptap-editor-content blockquote) {
    margin: 0.75rem 0;
    padding-left: 1rem;
    border-left: 3px solid var(--p-content-border-color, #ced4da);
    color: var(--p-text-muted-color, #6c757d);
}

.w-tiptap-body :deep(.tiptap-editor-content a) {
    color: var(--p-primary-color, #3b82f6);
    text-decoration: underline;
}

.w-tiptap-body :deep(.tiptap-editor-content hr) {
    margin: 1rem 0;
    border: none;
    border-top: 1px solid var(--p-content-border-color, #ced4da);
}

.w-tiptap-body :deep(.tiptap-editor-content:empty::before) {
    content: attr(data-placeholder);
    color: var(--p-text-muted-color, #adb5bd);
    pointer-events: none;
    float: left;
    height: 0;
}

.w-tiptap-html {
    display: flex;
    flex-direction: column;
    min-height: 320px;
    background: var(--p-surface-50, #f8f9fa);
}

.w-tiptap-html-textarea {
    flex: 1;
    min-height: 280px;
    margin: 0;
    padding: 0.75rem 1rem;
    border: 0;
    border-bottom: 1px solid var(--p-content-border-color, #ced4da);
    border-radius: 0;
    background: #1e293b;
    color: #e2e8f0;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
    font-size: 0.8125rem;
    line-height: 1.5;
    resize: vertical;
    outline: none;
}

.w-tiptap-html-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
}

.w-tiptap-html-btn {
    padding: 0.375rem 0.875rem;
    border: 1px solid var(--p-content-border-color, #ced4da);
    border-radius: 4px;
    background: var(--p-content-background, #fff);
    color: var(--p-text-color, #495057);
    font-size: 0.875rem;
    cursor: pointer;
}

.w-tiptap-html-btn-primary {
    background: var(--p-primary-color, #3b82f6);
    border-color: var(--p-primary-color, #3b82f6);
    color: #fff;
}

.w-tiptap-html-btn:hover {
    filter: brightness(0.97);
}
</style>
