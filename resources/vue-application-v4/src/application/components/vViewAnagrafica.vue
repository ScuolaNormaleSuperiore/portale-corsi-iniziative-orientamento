<template>
  <div class="grid grid-cols-12">
    <div class="col col-span-12 xl:col-span-12">
      <div>
        <template v-if="loaded">
          <slot name="content" :value="value" :metadata="metadata" :widgetsConfig="widgetsConfig" :loaded="loaded"
                :recordActionsConf="recordActionsConf">
            <div class="grid grid-cols-12 gap-2 mb-2" v-if="!inModal()">
              <div class="text-xl text-primary py-3 col-span-12 flex justify-center gap-2">
                <div>
                  {{ value.denominazione }} (Cod: {{ value.id }})
                </div>
                <v-record-widget field="pdf" ref="fields-pdf" :labelInfo="getLabelInfo('pdf')"
                                 :widgetConfig="widgetsConfig['pdf']">
                </v-record-widget>
              </div>
              <div class="py-0 col-span-12 flex justify-center">
                <v-record-widget field="fotos" ref="fields-fotos" :labelInfo="getLabelInfo('fotos')"
                                 :widgetConfig="widgetsConfig['fotos']">
                </v-record-widget>
              </div>

            </div>

            <div class="grid grid-cols-12 gap-1">


              <div class="py-0 col-span-12">
                Cod. Naz. <strong>{{ value.codice_univoco_nazionale || "N.D." }}</strong>
                - {{ value.fisica_giuridica === 'F' ? 'Persona Fisica' : 'Persona Giuridica' }}
                - {{ value.tipologia_cliente }}
              </div>
              <div class="py-0 col-span-12">
                Area geografica di riferimento: {{ value.area_geografica_riferimento_string }}
              </div>
              <div class="py-0 col-span-12" v-if="value.categoria_id > 0">
                Categoria: {{ value.categoria.descrizione }}
              </div>
            </div>

            <div class="grid grid-cols-12 gap-1 my-2 flex justify-start gap-2">
              <div class="py-0 col-span-12 flex flex-col lg:flex-row items-center gap-2 justify-between">
                <div class="py-1 flex flex-wrap gap-2 lg:max-w-3/4">
                  <Button v-for="(item,index) in value.qualifiche"
                          severity="info" variant="outlined" :label="item.descrizione"
                          size="small"
                  >

                  </Button>
                </div>
                <div class="py-1 flex flex-row lg:flex-col flex-1 gap-2 justify-between w-full">
                  <div class="">
                    <div class="text-sm text-center text-red-600">Delega privacy</div>
                    <div class="py-0 flex justify-center">
                      <v-record-widget field="deleghe" ref="fields-deleghe"
                                       :labelInfo="getLabelInfo('deleghe')"
                                       :widgetConfig="widgetsConfig['deleghe']">
                      </v-record-widget>
                    </div>
                  </div>
                  <div v-if="value.attachments && value.attachments.length > 0">
                    <div class="text-sm text-center text-red-600">Altri documenti</div>
                    <div class="py-0 flex justify-center">
                      <v-record-widget field="attachments" ref="fields-attachments"
                                       :labelInfo="getLabelInfo('attachments')"
                                       :widgetConfig="widgetsConfig['attachments']">
                      </v-record-widget>
                    </div>
                  </div>
                </div>

              </div>
            </div>


            <Divider align="center" class="actionsDivider">
              <span class="p-tag text-white px-5">
                  Dati anagrafici principali
              </span>
            </Divider>

            <div class="grid grid-cols-12 gap-1">

              <div class="py-0 col-span-12" v-if="value.alias">
                Alias: {{ value.alias }}
              </div>
              <template v-if="value.fisica_giuridica === 'F'">

                <div class="py-0 col-span-12">
                  Nato/a il {{ cs.CrudHelpers.formatDate(value.data_nascita, 'DD/MM/YYYY') }}
                  a {{ value.comune_nascita_id > 0 ? (value.comune_nascita.descrizione + ' (' + value.comune_nascita.provincia_sigla + ')') : 'N.D.' }}
                  - Sesso: {{ value.sesso || 'N.D.' }}
                </div>
                <div class="py-0 col-span-12">
                  Nazionalità: <strong>{{ value.nazione_id > 0 ? value.nazione.descrizione : 'Italiana' }}</strong>
                </div>
                <div class="py-0 col-span-12" v-if="value.codice_fiscale">
                  Cod. fisc.: <strong>{{ value.codice_fiscale }}</strong>
                </div>
                <div class="py-0 col-span-12" v-if="value.partita_iva">
                  P. IVA: <strong>{{ value.partita_iva }}</strong>
                </div>
                <div class="py-0 col-span-12" v-if="value.professione_id > 0">
                  Professione: {{ value.professione.descrizione }}
                </div>
                <div class="py-0 col-span-12" v-if="value.stato_civile_id > 0">
                  Stato civile: {{ value.stato_civile.descrizione }}
                </div>
              </template>

              <template v-else>
                <div class="py-0 col-span-12">
                  Costituita il {{ cs.CrudHelpers.formatDate(value.data_nascita, 'DD/MM/YYYY') }}
                  a {{ value.comune_nascita_id > 0 ?  (value.comune_nascita.descrizione + ' (' + value.comune_nascita.provincia_sigla + ')') : 'N.D.' }}
                </div>
                <div class="py-0 col-span-12">
                  Nazionalità: <strong>{{ value.nazione_id > 0 ? value.nazione.descrizione : 'Italiana' }}</strong>
                </div>
                <div class="py-0 col-span-12" v-if="value.codice_fiscale">
                  Cod. fisc.: <strong>{{ value.codice_fiscale }}</strong>
                </div>
                <div class="py-0 col-span-12" v-if="value.partita_iva">
                  P. IVA: <strong>{{ value.partita_iva }}</strong>
                </div>
                <div class="py-0 col-span-12" v-if="value.natura_giuridica_id > 0">
                  Natura giuridica: {{ value.natura_giuridica.descrizione }}
                </div>
                <div class="py-0 col-span-12">
                  GAL: {{ value.gal ? 'SI' : 'NO' }}
                </div>
                <div class="py-0 col-span-12 flex items-center justify-start" v-if="value.rapplegale_id > 0">
                  <div>Rapp. legale:</div>
                  <div>

                    <Button severity="success" class="p-0! border border-green-500"
                            :title="value.rapp_legale.denominazione + ' (Cod: ' + value.rapp_legale.id +')'"
                            :label="value.rapp_legale.denominazione + ' (Cod: ' + value.rapp_legale.id +')'"
                            variant="link"
                            size="normal" as="a" :href="'/#/manage/edit/ModelUnicoAnagrafica/'+value.rapp_legale.id"
                            rel="noopener"
                    />
                  </div>
                </div>
              </template>
            </div>

            <Divider align="center" class="actionsDivider">
              <span class="p-tag text-white px-5">
                  Dati contabili
              </span>
            </Divider>

            <div class="grid grid-cols-12 gap-1">

              <div class="py-0 col-span-12" v-if="value.forma_pagamento_id > 0">
                Forma di pagamento preferita: {{ value.forma_pagamento.descrizione }}
              </div>
              <div class="py-0 col-span-12">
                Codice/PEC x fatt. elettronica: <span>{{ value.codice_fatt_el || value.pec_fatt_el || 'N.D.' }}</span>
              </div>
              <div class="py-0 col-span-12">
                P.IVA esonerata: {{ value.piva_esonerata ? 'SI' : 'NO' }}
              </div>
              <div class="py-0 col-span-12">
                {{ value.regime_fatt_el ? ('Regime di fatt: ' + value.regime_fatt_el) : '' }}
              </div>
              <div class="py-0 col-span-12" v-if="value.pa > 0">
                Pubblica Amministrazione - Split Payment: <span>{{ value.split_payment ? 'SI' : 'NO' }}</span>
              </div>


            </div>

            <Divider align="center" class="actionsDivider">
              <span class="p-tag text-white px-5">
                  Indirizzo fiscale / principale
              </span>
            </Divider>

            <div class="grid grid-cols-12 gap-1">

              <div class="py-0 col-span-12">
                {{ value.indirizzo }} {{ value.numero_civico }}
              </div>
              <div class="py-0 col-span-12">
                <span v-if="value.localita">{{ value.localita }} - </span>
                {{ value.cap }} {{ value.comune_residenza.descrizione }} ({{ value.comune_residenza.provincia_sigla }})
              </div>
              <div class="py-0 col-span-12" v-if="value.residente === 0">
                NON RESIDENTE
              </div>

            </div>

            <template v-if="value.indirizzi && value.indirizzi.length > 0">
              <Divider align="center" class="actionsDivider">
                <span class="p-tag text-white px-5">
                    Altri indirizzi
                </span>
              </Divider>

              <div class="grid grid-cols-12 gap-1">

                <div class="py-0 col-span-12 lg:col-span-6" v-for="(item, index) in value.indirizzi" :key="index">
                  <div class="w-full py-0 col-span-12" v-if="item.qualifichedescrizioni">
                    Tipo indirizzo: {{ item.qualifichedescrizioni }}
                  </div>
                  <div class="w-full py-0 col-span-12">
                    {{ item.indirizzo }} {{ item.numero_civico }}
                  </div>
                  <div class="w-full py-0 col-span-12">
                    <span v-if="item.localita">{{ item.localita }} - </span>
                    {{ item.cap }} {{ item.comune.descrizione }} ({{ item.comune.provincia_sigla }})
                  </div>
                  <div class="w-full py-0 col-span-12" v-if="item.contatto">
                    Contatto: {{ item.contatto }}
                  </div>
                  <div class="w-full py-0 pb-1 mb-2 border-b col-span-12" v-if="item.note">
                    Note: {{ item.note }}
                  </div>
                </div>

              </div>
            </template>

            <template v-if="value.sedi_operative && value.sedi_operative.length > 0">
              <Divider align="center" class="actionsDivider">
              <span class="p-tag text-white px-5">
                  Sedi operative
              </span>
              </Divider>

              <div class="grid grid-cols-12 gap-1">

                <div class="w-full py-0 col-span-12 lg:col-span-6" v-for="(item, index) in value.sedi_operative"
                     :key="index">

                  <div class="w-full py-0 col-span-12">
                    {{ item.codice }} - {{ item.descrizione }}
                  </div>
                  <div class="w-full py-0 col-span-12">
                    Sezionale IVA: {{ item.sezionale_iva || 'N.D.' }} - Centro costo-ricavo:
                    {{ item.centro_costo_ricavo || 'N.D.' }}
                  </div>
                  <div class="w-full py-0 col-span-12">
                    Tipo di possesso: {{ item.tipo_conduzione_id > 0 ? item.tipo_conduzione.descrizione : 'N.D.' }} -
                    Solo
                    recapito postale: {{ item.recapito > 0 ? 'SI' : 'NO' }}
                  </div>

                </div>
              </div>

            </template>

            <Divider align="center" class="actionsDivider">
              <span class="p-tag text-white px-5">
                  Contatti principali
              </span>
            </Divider>

            <div class="grid grid-cols-12 gap-1">

              <div class="py-0 col-span-12">
                Cell: <span class="font-bold">{{ value.cel1 || 'N.D.' }}</span> / Tel: <span
                  class="font-bold">{{ value.tel1 || 'N.D.' }}</span>
              </div>
              <div class="py-0 col-span-12">
                E-mail: <span class="font-bold">{{ value.email || 'N.D.' }}</span> / PEC: <span
                  class="font-bold">{{ value.pec || 'N.D.' }}</span>
              </div>
              <div class="py-0 col-span-12">
                Fax: <span class="font-bold">{{ value.fax || 'N.D.' }}</span> / Sito web: <span
                  class="font-bold">{{ value.sito_web || 'N.D.' }}</span>
              </div>

            </div>

            <template v-if="value.contatti && value.contatti.length > 0">
              <Divider align="center" class="actionsDivider">
              <span class="p-tag text-white px-5">
                  Altri contatti
              </span>
              </Divider>

              <div class="grid grid-cols-12 gap-1" v-for="(item, index) in value.contatti" :key="index">

                <div class="py-0 col-span-12">
                  {{ item.valore }} <span v-if="item.descrizione"> - {{ item.descrizione }}</span>
                </div>

              </div>

            </template>

            <template v-if="value.attivita && value.attivita.length > 0">
              <Divider align="center" class="actionsDivider">
              <span class="p-tag text-white px-5">
                  Attività
              </span>
              </Divider>

              <div class="grid grid-cols-12 gap-1" v-for="(item, index) in value.attivita" :key="index">

                <div class="py-0 col-span-12">
                  <strong>{{ item.principale ? 'Att. principale - ' : '' }}</strong> {{ item.attivita.descrizione }}
                </div>
                <div class="py-0 col-span-12">
                  dal: {{ cs.CrudHelpers.formatDate(item.data_inizio_attivita, 'DD/MM/YYYY') }}
                  <span v-if="item.data_fine_attivita"> al: {{
                      cs.CrudHelpers.formatDate(item.data_fine_attivita, 'DD/MM/YYYY')
                    }}</span>
                </div>
                <div class="py-0 col-span-12" v-if="item.natura_giuridica_id > 0">
                  Natura giuridica: {{ item.natura_giuridica.descrizione }}
                </div>
                <div class="py-0 col-span-12">
                  <strong>CCIAA - </strong> N. {{ item.numero_iscrizione_cciaa }},
                  data iscrizione: {{ cs.CrudHelpers.formatDate(item.data_iscrizione_cciaa, 'DD/MM/YYYY') }}
                  <span v-if="item.data_variazione_cciaa">, data variazione: {{
                      cs.CrudHelpers.formatDate(item.data_variazione_cciaa, 'DD/MM/YYYY')
                    }}</span>
                  <span v-if="item.data_cancellazione_cciaa">, data cancellazione: {{
                      cs.CrudHelpers.formatDate(item.data_cancellazione_cciaa, 'DD/MM/YYYY')
                    }}</span>
                </div>
                <div class="py-0 col-span-12">
                  <strong>TRIBUNALE - </strong> N. {{ item.numero_iscrizione_tribunale }},
                  data iscrizione: {{ cs.CrudHelpers.formatDate(item.data_iscrizione_tribunale, 'DD/MM/YYYY') }}
                </div>
                <div class="py-0 col-span-12">
                  Cap. Soc. {{ item.capitale_sociale }} - REA: {{ item.rea }} - ID Com. Cc.: {{ item.id_com_cc }}
                </div>
              </div>

            </template>

            <template v-if="value.banche && value.banche.length > 0">
              <Divider align="center" class="actionsDivider">
              <span class="p-tag text-white px-5">
                  Banche di appoggio
              </span>
              </Divider>

              <div class="grid grid-cols-12 gap-1">

                <div class="py-0 col-span-12 lg:col-span-6" v-for="(item, index) in value.banche" :key="index">

                  <div class="py-0 col-span-12">
                    {{ item.banca.descrizione }} - Agenzia: {{ item.agenzia || 'N.D.' }}
                  </div>
                  <div class="py-0 col-span-12">
                    ABI: {{ item.abi }} - CAB: {{ item.cab }} - CIN: {{ item.cin }} - CC: {{ item.cc }}
                  </div>
                  <div class="py-0 col-span-12">
                    IBAN: <strong>{{ item.iban || 'N.D.' }}</strong>
                  </div>
                  <div class="py-0 col-span-12 font-bold">
                    Servizi associati:
                  </div>
                  <div class="py-0 col-span-12">
                    MAV: {{ item.mav > 0 ? 'SI' : 'NO' }}
                    - RID: {{ item.rid > 0 ? 'SI' : 'NO' }}
                    <span v-if="item.altro_servizio_id > 0"> - Altro: {{ item.altro_servizio.descrizione }}</span>
                  </div>
                </div>

              </div>
            </template>


            <Accordion :ref="'accordion-correlazioni'" class="accordionRecordGroup"
                       value="false" :class="'my-3 mt-5'">
              <AccordionPanel class="accordionPanelRecordGroup" value="0">

                <AccordionHeader class="accordionPanelHeaderRecordGroup">
                  Relazioni anagrafiche
                </AccordionHeader>
                <AccordionContent class="accordionPanelContentRecordGroup">

                  <div v-if="value.adesioni_out && value.adesioni_out.length > 0"
                        class="w-full @container flex justify-center my-3 pb-3 border-b border-green-700">

                    <div class="flex-1 overflow-auto">

                      <DataTable size=small stripedRows :value="value.adesioni_out" tableStyle="min-width: 50rem">
                        <template #header>
                          <div class="flex flex-wrap gap-2 items-center justify-between">
                            <h4 class="m-0 font-bold text-lg text-center uppercase w-full text-primary">Adesioni</h4>
                          </div>
                        </template>

                        <Column field="aderito" header="Aderito" class="min-w-[150px]">
                          <template #body="slotProps">
                            {{ slotProps.data.aderito.denominazione }}
                          </template>
                        </Column>
                        <Column field="sede_operativa_id" header="Sede">
                          <template #body="slotProps">
                            {{ slotProps.data.sede.codice }}
                          </template>
                        </Column>
                        <Column field="natura_relazione" header="Nat. relaz.">
                          <template #body="slotProps">
                            <template v-if="slotProps.data.blocco_amministrativo > 0">
                              <OverlayBadge severity="danger" size="small" value="B"
                                            title="Blocco amministrativo"
                                            :pt="{
                            root: {
                                          class: 'tOverlay'
                            }}"
                              >
                                <div class="">{{ slotProps.data.natura_relazione.descrizione }}</div>
                              </OverlayBadge>
                            </template>
                            <template v-else>
                              {{ slotProps.data.natura_relazione.descrizione }}
                            </template>
                          </template>
                        </Column>
                        <Column field="data_iscrizione" header="Data iscr.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_iscrizione, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="data_variazione" header="Data var.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_variazione, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="data_dimissioni" header="Data dim.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_dimissioni, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="annotazioni" header="Note" class="min-w-[120px]"></Column>
                        <Column field="matricola" header="Matricola"></Column>
                        <Column field="status" header="Status">
                          <template #body="slotProps">
                            <div v-if="slotProps.data.status">
                              <div>
                                {{ slotProps.data.status }}
                              </div>
                              <div>
                                {{ cs.CrudHelpers.formatDate(slotProps.data.data_status, 'DD/MM/YYYY') }}
                              </div>
                            </div>
                          </template>
                        </Column>
                      </DataTable>
                    </div>

                  </div>

                  <div v-if="value.servizi_out && value.servizi_out.length > 0"
                      class="w-full @container flex justify-center my-3 pb-3 border-b border-green-700">

                    <div class="flex-1 overflow-auto">

                      <DataTable size=small stripedRows :value="value.servizi_out" tableStyle="min-width: 50rem">
                        <template #header>
                          <div class="flex flex-wrap gap-2 items-center justify-between">
                            <h4 class="m-0 font-bold text-lg text-center uppercase w-full text-primary">Servizi</h4>
                          </div>
                        </template>

                        <Column field="aderito" header="Aderito" class="min-w-[150px]">
                          <template #body="slotProps">
                            {{ slotProps.data.aderito.denominazione }}
                          </template>
                        </Column>
                        <Column field="sede_operativa_id" header="Sede">
                          <template #body="slotProps">
                            {{ slotProps.data.sede.codice }}
                          </template>
                        </Column>
                        <Column field="natura_relazione" header="Nat. relaz.">
                          <template #body="slotProps">
                            <template v-if="slotProps.data.blocco_amministrativo > 0">
                              <OverlayBadge severity="danger" size="small" value="B"
                                            title="Blocco amministrativo"
                                            :pt="{
                            root: {
                                          class: 'tOverlay'
                            }}"
                              >
                                <div class="">{{ slotProps.data.natura_relazione.descrizione }}</div>
                              </OverlayBadge>
                            </template>
                            <template v-else>
                              {{ slotProps.data.natura_relazione.descrizione }}
                            </template>
                          </template>
                        </Column>
                        <Column field="data_iscrizione" header="Data iscr.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_iscrizione, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="data_variazione" header="Data var.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_variazione, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="data_dimissioni" header="Data dim.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_dimissioni, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="annotazioni" header="Note" class="min-w-[120px]"></Column>
                        <Column field="matricola" header="Matricola"></Column>
                        <Column field="status" header="Status">
                          <template #body="slotProps">
                            <div v-if="slotProps.data.status">
                              <div>
                                {{ slotProps.data.status }}
                              </div>
                              <div>
                                {{ cs.CrudHelpers.formatDate(slotProps.data.data_status, 'DD/MM/YYYY') }}
                              </div>
                            </div>
                          </template>
                        </Column>
                      </DataTable>
                    </div>

                  </div>

                  <div v-if="value.cariche_out && value.cariche_out.length > 0"
                       class="w-full @container flex justify-center my-3 pb-3 border-b border-green-700">

                    <div class="flex-1 overflow-auto">

                      <DataTable size=small stripedRows :value="value.cariche_out" tableStyle="min-width: 50rem">
                        <template #header>
                          <div class="flex flex-wrap gap-2 items-center justify-between">
                            <h4 class="m-0 font-bold text-lg text-center uppercase w-full text-primary">Cariche ricoperte</h4>
                          </div>
                        </template>

                        <Column field="aderito" header="Soggetto" class="min-w-[150px]">
                          <template #body="slotProps">
                            {{ slotProps.data.aderito.denominazione }}
                          </template>
                        </Column>
                        <Column field="natura_relazione" header="Carica">
                          <template #body="slotProps">
                              {{ slotProps.data.natura_relazione.descrizione }}
                          </template>
                        </Column>
                        <Column field="data_iscrizione" header="Data iscr.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_iscrizione, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="data_variazione" header="Data var.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_variazione, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="data_dimissioni" header="Data dim.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_dimissioni, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="annotazioni" header="Note" class="min-w-[120px]"></Column>
                        <Column field="matricola" header="Matricola"></Column>
                      </DataTable>
                    </div>

                  </div>

                  <div v-if="value.cariche_in && value.cariche_in.length > 0"
                       class="w-full @container flex justify-center my-3 pb-3 border-b border-green-700">

                    <div class="flex-1 overflow-auto">

                      <DataTable size=small stripedRows :value="value.cariche_in" tableStyle="min-width: 50rem">
                        <template #header>
                          <div class="flex flex-wrap gap-2 items-center justify-between">
                            <h4 class="m-0 font-bold text-lg text-center uppercase w-full text-primary">Cariche interne</h4>
                          </div>
                        </template>

                        <Column field="aderente" header="Incaricato" class="min-w-[150px]">
                          <template #body="slotProps">
                            {{ slotProps.data.aderente.denominazione }}
                          </template>
                        </Column>
                        <Column field="natura_relazione" header="Carica">
                          <template #body="slotProps">
                            {{ slotProps.data.natura_relazione.descrizione }}
                          </template>
                        </Column>
                        <Column field="data_iscrizione" header="Data iscr.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_iscrizione, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="data_variazione" header="Data var.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_variazione, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="data_dimissioni" header="Data dim.">
                          <template #body="slotProps">
                            {{ cs.CrudHelpers.formatDate(slotProps.data.data_dimissioni, 'DD/MM/YYYY') }}
                          </template>
                        </Column>
                        <Column field="annotazioni" header="Note" class="min-w-[120px]"></Column>
                        <Column field="matricola" header="Matricola"></Column>
                      </DataTable>
                    </div>

                  </div>

                  <div v-if="value.partecipazioni_in && value.partecipazioni_in.length > 0"
                       class="w-full @container flex justify-center my-3 pb-3 border-b border-green-700">

                    <div class="flex-1 overflow-auto">

                      <DataTable size=small stripedRows :value="value.partecipazioni_in" tableStyle="min-width: 50rem">
                        <template #header>
                          <div class="flex flex-wrap gap-2 items-center justify-between">
                            <h4 class="m-0 font-bold text-lg text-center uppercase w-full text-primary">Partecipazioni interne</h4>
                          </div>
                        </template>

                        <Column field="aderente" header="Partecipante" class="min-w-[150px]">
                          <template #body="slotProps">
                            {{ slotProps.data.aderente.denominazione }}
                          </template>
                        </Column>
                        <Column field="quota" header="Quota">
                          <template #body="slotProps">
                            {{ slotProps.data.quota }}%
                          </template>
                        </Column>
                      </DataTable>
                    </div>

                  </div>

                  <div v-if="value.partecipazioni_servizi_out && value.partecipazioni_servizi_out.length > 0"
                       class="w-full @container flex justify-center my-3 pb-3 border-b border-green-700">

                    <div class="flex-1 overflow-auto">

                      <DataTable size=small stripedRows :value="value.partecipazioni_servizi_out" tableStyle="min-width: 50rem">
                        <template #header>
                          <div class="flex flex-wrap gap-2 items-center justify-between">
                            <h4 class="m-0 font-bold text-lg text-center uppercase w-full text-primary">Partecipazioni a società di servizi e altri enti inclusi nel perimetro territoriale</h4>
                          </div>
                        </template>

                        <Column field="aderito" header="Partecipata" class="min-w-[150px]">
                          <template #body="slotProps">
                            {{ slotProps.data.aderito.denominazione }}
                          </template>
                        </Column>
                        <Column field="quota" header="Quota">
                          <template #body="slotProps">
                            {{ slotProps.data.quota }}%
                          </template>
                        </Column>
                      </DataTable>
                    </div>

                  </div>

                  <div v-if="value.partecipazioni_altro_out && value.partecipazioni_altro_out.length > 0"
                       class="w-full @container flex justify-center my-3 pb-3 border-b border-green-700">

                    <div class="flex-1 overflow-auto">

                      <DataTable size=small stripedRows :value="value.partecipazioni_altro_out" tableStyle="min-width: 50rem">
                        <template #header>
                          <div class="flex flex-wrap gap-2 items-center justify-between">
                            <h4 class="m-0 font-bold text-lg text-center uppercase w-full text-primary">Altre partecipazioni</h4>
                          </div>
                        </template>

                        <Column field="aderito" header="Partecipata" class="min-w-[150px]">
                          <template #body="slotProps">
                            {{ slotProps.data.aderito.denominazione }}
                          </template>
                        </Column>
                        <Column field="quota" header="Quota">
                          <template #body="slotProps">
                            {{ slotProps.data.quota }}%
                          </template>
                        </Column>
                      </DataTable>
                    </div>

                  </div>

                </AccordionContent>
              </AccordionPanel>
            </Accordion>


          </slot>
        </template>
      </div>
    </div>

  </div>
</template>

<script>
import cs from 'cupparis-primevue';
import OverlayBadge from 'primevue/overlaybadge';

export default {

  name: "vViewAnagrafica",
  extends: cs.vView,
  data: function () {
    let that = this;


    console.log("CONFFFFFF", this.groups, this.conf);
    return {
      datiPrincipali: this.getGroupFromName('dati-principali'),
      cs: cs,
    }
  }
  ,
  components: {
    cAction: cs.cAction,
    OverlayBadge: OverlayBadge,
  }
  ,
  methods: {
    inModal() {
      return this.manageInstance.viewInModal;
    }
  }
}
</script>

<style>
.tOverlay .p-badge {
  transform: translate(-10%, -30%) !important
}
</style>