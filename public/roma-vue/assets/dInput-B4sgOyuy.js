import{K as h,L as y,M as $,N as c,c as f,o as l,O as k,_ as w,P as I,Q as S,b as u,l as s,w as p,a as o,R as _,d as C,t as z,i as B}from"./index-B0a8EfES.js";var P={name:"BaseInput",extends:h,props:{size:{type:String,default:null},fluid:{type:Boolean,default:null},variant:{type:String,default:null}},inject:{$parentInstance:{default:void 0},$pcFluid:{default:void 0}},computed:{$variant:function(){var n;return(n=this.variant)!==null&&n!==void 0?n:this.$primevue.config.inputStyle||this.$primevue.config.inputVariant},$fluid:function(){var n;return(n=this.fluid)!==null&&n!==void 0?n:!!this.$pcFluid},hasFluid:function(){return this.$fluid}}},T=`
    .p-inputtext {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('inputtext.color');
        background: dt('inputtext.background');
        padding-block: dt('inputtext.padding.y');
        padding-inline: dt('inputtext.padding.x');
        border: 1px solid dt('inputtext.border.color');
        transition:
            background dt('inputtext.transition.duration'),
            color dt('inputtext.transition.duration'),
            border-color dt('inputtext.transition.duration'),
            outline-color dt('inputtext.transition.duration'),
            box-shadow dt('inputtext.transition.duration');
        appearance: none;
        border-radius: dt('inputtext.border.radius');
        outline-color: transparent;
        box-shadow: dt('inputtext.shadow');
    }

    .p-inputtext:enabled:hover {
        border-color: dt('inputtext.hover.border.color');
    }

    .p-inputtext:enabled:focus {
        border-color: dt('inputtext.focus.border.color');
        box-shadow: dt('inputtext.focus.ring.shadow');
        outline: dt('inputtext.focus.ring.width') dt('inputtext.focus.ring.style') dt('inputtext.focus.ring.color');
        outline-offset: dt('inputtext.focus.ring.offset');
    }

    .p-inputtext.p-invalid {
        border-color: dt('inputtext.invalid.border.color');
    }

    .p-inputtext.p-variant-filled {
        background: dt('inputtext.filled.background');
    }

    .p-inputtext.p-variant-filled:enabled:hover {
        background: dt('inputtext.filled.hover.background');
    }

    .p-inputtext.p-variant-filled:enabled:focus {
        background: dt('inputtext.filled.focus.background');
    }

    .p-inputtext:disabled {
        opacity: 1;
        background: dt('inputtext.disabled.background');
        color: dt('inputtext.disabled.color');
    }

    .p-inputtext::placeholder {
        color: dt('inputtext.placeholder.color');
    }

    .p-inputtext.p-invalid::placeholder {
        color: dt('inputtext.invalid.placeholder.color');
    }

    .p-inputtext-sm {
        font-size: dt('inputtext.sm.font.size');
        padding-block: dt('inputtext.sm.padding.y');
        padding-inline: dt('inputtext.sm.padding.x');
    }

    .p-inputtext-lg {
        font-size: dt('inputtext.lg.font.size');
        padding-block: dt('inputtext.lg.padding.y');
        padding-inline: dt('inputtext.lg.padding.x');
    }

    .p-inputtext-fluid {
        width: 100%;
    }
`,V={root:function(n){var e=n.instance,i=n.props;return["p-inputtext p-component",{"p-filled":e.$filled,"p-inputtext-sm p-inputfield-sm":i.size==="small","p-inputtext-lg p-inputfield-lg":i.size==="large","p-invalid":e.$invalid,"p-variant-filled":e.$variant==="filled","p-inputtext-fluid":e.$fluid}]}},F=y.extend({name:"inputtext",style:T,classes:V}),j={name:"BaseInputText",extends:P,style:F,provide:function(){return{$pcInputText:this,$parentInstance:this}}};function d(t){"@babel/helpers - typeof";return d=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},d(t)}function D(t,n,e){return(n=H(n))in t?Object.defineProperty(t,n,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[n]=e,t}function H(t){var n=N(t,"string");return d(n)=="symbol"?n:n+""}function N(t,n){if(d(t)!="object"||!t)return t;var e=t[Symbol.toPrimitive];if(e!==void 0){var i=e.call(t,n);if(d(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(t)}var v={name:"InputText",extends:j,inheritAttrs:!1,methods:{onInput:function(n){this.writeValue(n.target.value,n)}},computed:{attrs:function(){return c(this.ptmi("root",{context:{filled:this.$filled,disabled:this.disabled}}),this.formField)},dataP:function(){return $(D({invalid:this.$invalid,fluid:this.$fluid,filled:this.$variant==="filled"},this.size,this.size))}}},L=["value","name","disabled","aria-invalid","data-p"];function M(t,n,e,i,b,a){return l(),f("input",c({type:"text",class:t.cx("root"),value:t.d_value,name:t.name,disabled:t.disabled,"aria-invalid":t.$invalid||void 0,"data-p":a.dataP,onInput:n[0]||(n[0]=function(){return a.onInput&&a.onInput.apply(a,arguments)})},a.attrs),null,16,L)}v.render=M;const E={name:"_dInput",extends:k,mounted(){this.title||(this.title="app.richiesta-dati")},methods:{ok:function(){let t=this;if(t.widgetConf&&(t.value=t.$refs.widget.getValue()),console.debug("ok value",t.widgetConf),t.callbacks.ok&&{}.toString.call(t.callbacks.ok)==="[object Function]")return t.callbacks.ok.apply(t);console.log("default ok"),this.hide()}}},K={name:"d-input",components:{Button:S,Dialog:I,InputText:v},extends:E},O={class:"text-xl"},U={ref:"el"},A={class:"flex gap-5 text-primary"},Q=["innerHTML"],R={key:0};function q(t,n,e,i,b,a){const g=u("InputText"),m=u("Button"),x=u("Dialog");return l(),s(x,{class:"p-dialog",visible:t.display,"onUpdate:visible":n[1]||(n[1]=r=>t.display=r),modal:!0,style:B({width:t.width}),onHide:t.hide},{header:p(()=>[o("h3",O,z(t.translate(t.title)),1)]),footer:p(()=>[C(m,{label:t.translate("app.ok"),icon:"pi pi-check",autofocus:"",onClick:t.ok},null,8,["label","onClick"])]),default:p(()=>[o("div",U,[o("div",A,[n[2]||(n[2]=o("div",null,[o("i",{class:"fa fa-info-circle fa-2x"})],-1)),o("div",null,[o("div",{innerHTML:t.message},null,8,Q),t.widgetConf?(l(),f("div",R,[(l(),s(_(t.widgetConf.type),{ref:"widget",conf:t.widgetConf},null,8,["conf"]))])):(l(),s(g,{key:1,modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=r=>t.value=r),onChange:t.ok},null,8,["modelValue","onChange"]))])])],512)]),_:1},8,["visible","style","onHide"])}const J=w(K,[["render",q]]);export{J as default};
