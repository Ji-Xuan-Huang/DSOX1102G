# DSOX1102G SCPI Command Reference

> Source: Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide, document 9018-07554. This searchable reference follows its command summaries and detailed command chapters. Page numbers are printed page numbers.

## Usage notes

- SCPI keywords use the guide's mixed case; uppercase letters indicate the accepted short form.
- `?` marks a query. Square brackets indicate optional syntax. Angle-bracket terms are parameter placeholders.
- Check model, firmware, and installed options/licenses because availability varies across the 1000 X-Series.
- For binary waveform queries, follow the block-length and byte-order rules in the command details.

## Command index

- [`*CLS`](#cls) - guide p. 111
- [`*ESE`](#ese) - guide p. 112
- [`*ESR`](#esr) - guide p. 114
- [`*IDN`](#idn) - guide p. 116
- [`*LRN`](#lrn) - guide p. 117
- [`*OPC`](#opc) - guide p. 118
- [`*OPT`](#opt) - guide p. 119
- [`*RCL`](#rcl) - guide p. 120
- [`*RST`](#rst) - guide p. 121
- [`*SAV`](#sav) - guide p. 124
- [`*SRE`](#sre) - guide p. 125
- [`*STB`](#stb) - guide p. 127
- [`*TRG`](#trg) - guide p. 129
- [`*TST`](#tst) - guide p. 130
- [`*WAI`](#wai) - guide p. 131
- [`:AER`](#aer) - guide p. 136
- [`:AUToscale`](#autoscale) - guide p. 137
- [`:AUToscale:AMODE`](#autoscale-amode) - guide p. 139
- [`:AUToscale:CHANnels`](#autoscale-channels) - guide p. 140
- [`:AUToscale:FDEBug`](#autoscale-fdebug) - guide p. 141
- [`:BLANk`](#blank) - guide p. 142
- [`:DIGitize`](#digitize) - guide p. 143
- [`:MTEenable`](#mteenable) - guide p. 144
- [`:MTERegister[:EVENt]`](#mteregister-event) - guide p. 146
- [`:OPEE`](#opee) - guide p. 148
- [`:OPERegister:CONDition`](#operegister-condition) - guide p. 150
- [`:OPERegister[:EVENt]`](#operegister-event) - guide p. 152
- [`:OVLenable`](#ovlenable) - guide p. 154
- [`:OVLRegister`](#ovlregister) - guide p. 156
- [`:PRINt`](#print) - guide p. 158
- [`:RUN`](#run) - guide p. 159
- [`:SERial`](#serial) - guide p. 160
- [`:SINGle`](#single) - guide p. 161
- [`:STATus`](#status) - guide p. 162
- [`:STOP`](#stop) - guide p. 163
- [`:TER`](#ter) - guide p. 164
- [`:VIEW`](#view) - guide p. 165
- [`:ABUS:BIT<m>`](#abus-bit-m) - guide p. 169
- [`:ABUS:BITS`](#abus-bits) - guide p. 170
- [`:ABUS:CLEar`](#abus-clear) - guide p. 172
- [`:ABUS:DISPlay`](#abus-display) - guide p. 173
- [`:ABUS:LABel`](#abus-label) - guide p. 174
- [`:ABUS:MASK`](#abus-mask) - guide p. 175
- [`:ACQuire:COMPlete`](#acquire-complete) - guide p. 179
- [`:ACQuire:COUNt`](#acquire-count) - guide p. 180
- [`:ACQuire:MODE`](#acquire-mode) - guide p. 181
- [`:ACQuire:POINts`](#acquire-points) - guide p. 182
- [`:ACQuire:SEGMented:ANALyze`](#acquire-segmented-analyze) - guide p. 183
- [`:ACQuire:SEGMented:COUNt`](#acquire-segmented-count) - guide p. 184
- [`:ACQuire:SEGMented:INDex`](#acquire-segmented-index) - guide p. 185
- [`:ACQuire:SRATe`](#acquire-srate) - guide p. 188
- [`:ACQuire:TYPE`](#acquire-type) - guide p. 189
- [`:CALibrate:DATE`](#calibrate-date) - guide p. 193
- [`:CALibrate:LABel`](#calibrate-label) - guide p. 194
- [`:CALibrate:OUTPut`](#calibrate-output) - guide p. 195
- [`:CALibrate:PROTected`](#calibrate-protected) - guide p. 196
- [`:CALibrate:STARt`](#calibrate-start) - guide p. 197
- [`:CALibrate:STATus`](#calibrate-status) - guide p. 198
- [`:CALibrate:TEMPerature`](#calibrate-temperature) - guide p. 199
- [`:CALibrate:TIME`](#calibrate-time) - guide p. 200
- [`:CHANnel<n>:BANDwidth`](#channel-n-bandwidth) - guide p. 204
- [`:CHANnel<n>:BWLimit`](#channel-n-bwlimit) - guide p. 205
- [`:CHANnel<n>:COUPling`](#channel-n-coupling) - guide p. 206
- [`:CHANnel<n>:DISPlay`](#channel-n-display) - guide p. 207
- [`:CHANnel<n>:IMPedance`](#channel-n-impedance) - guide p. 208
- [`:CHANnel<n>:INVert`](#channel-n-invert) - guide p. 209
- [`:CHANnel<n>:LABel`](#channel-n-label) - guide p. 210
- [`:CHANnel<n>:OFFSet`](#channel-n-offset) - guide p. 211
- [`:CHANnel<n>:PROBe`](#channel-n-probe) - guide p. 212
- [`:CHANnel<n>:PROBe:HEAD[:TYPE]`](#channel-n-probe-head-type) - guide p. 213
- [`:CHANnel<n>:PROBe:ID`](#channel-n-probe-id) - guide p. 214
- [`:CHANnel<n>:PROBe:SKEW`](#channel-n-probe-skew) - guide p. 215
- [`:CHANnel<n>:PROBe:STYPe`](#channel-n-probe-stype) - guide p. 216
- [`:CHANnel<n>:PROTection`](#channel-n-protection) - guide p. 217
- [`:CHANnel<n>:RANGe`](#channel-n-range) - guide p. 218
- [`:CHANnel<n>:SCALe`](#channel-n-scale) - guide p. 219
- [`:CHANnel<n>:UNITs`](#channel-n-units) - guide p. 220
- [`:CHANnel<n>:VERNier`](#channel-n-vernier) - guide p. 221
- [`:DEMO:FUNCtion`](#demo-function) - guide p. 224
- [`:DEMO:OUTPut`](#demo-output) - guide p. 226
- [`:DISPlay:ANNotation`](#display-annotation) - guide p. 229
- [`:DISPlay:ANNotation:BACKground`](#display-annotation-background) - guide p. 230
- [`:DISPlay:ANNotation:COLor`](#display-annotation-color) - guide p. 231
- [`:DISPlay:ANNotation:TEXT`](#display-annotation-text) - guide p. 232
- [`:DISPlay:CLEar`](#display-clear) - guide p. 233
- [`:DISPlay:DATA`](#display-data) - guide p. 234
- [`:DISPlay:INTensity:WAVeform`](#display-intensity-waveform) - guide p. 235
- [`:DISPlay:LABel`](#display-label) - guide p. 236
- [`:DISPlay:LABList`](#display-lablist) - guide p. 237
- [`:DISPlay:MENU:TIMeout`](#display-menu-timeout) - guide p. 238
- [`:DISPlay:PERSistence`](#display-persistence) - guide p. 239
- [`:DISPlay:VECTors`](#display-vectors) - guide p. 240
- [`:DVM:ARANge`](#dvm-arange) - guide p. 242
- [`:DVM:CURRent`](#dvm-current) - guide p. 243
- [`:DVM:ENABle`](#dvm-enable) - guide p. 244
- [`:DVM:FREQuency`](#dvm-frequency) - guide p. 245
- [`:DVM:MODE`](#dvm-mode) - guide p. 246
- [`:DVM:SOURce`](#dvm-source) - guide p. 247
- [`:EXTernal:BWLimit`](#external-bwlimit) - guide p. 251
- [`:EXTernal:DISPlay`](#external-display) - guide p. 252
- [`:EXTernal:LABel`](#external-label) - guide p. 253
- [`:EXTernal:LEVel`](#external-level) - guide p. 254
- [`:EXTernal:POSition`](#external-position) - guide p. 255
- [`:EXTernal:PROBe`](#external-probe) - guide p. 256
- [`:EXTernal:RANGe`](#external-range) - guide p. 257
- [`:EXTernal:UNITs`](#external-units) - guide p. 258
- [`:FFT:CENTer`](#fft-center) - guide p. 261
- [`:FFT:DISPlay`](#fft-display) - guide p. 262
- [`:FFT:OFFSet`](#fft-offset) - guide p. 263
- [`:FFT:RANGe`](#fft-range) - guide p. 264
- [`:FFT:REFerence`](#fft-reference) - guide p. 265
- [`:FFT:SCALe`](#fft-scale) - guide p. 266
- [`:FFT:SOURce1`](#fft-source1) - guide p. 267
- [`:FFT:SPAN`](#fft-span) - guide p. 268
- [`:FFT:VTYPe`](#fft-vtype) - guide p. 269
- [`:FFT:WINDow`](#fft-window) - guide p. 270
- [`:FRANalysis:DATA`](#franalysis-data) - guide p. 275
- [`:FRANalysis:ENABle`](#franalysis-enable) - guide p. 276
- [`:FRANalysis:FREQuency:MODE`](#franalysis-frequency-mode) - guide p. 277
- [`:FRANalysis:FREQuency:SINGle`](#franalysis-frequency-single) - guide p. 278
- [`:FRANalysis:FREQuency:STARt`](#franalysis-frequency-start) - guide p. 279
- [`:FRANalysis:FREQuency:STOP`](#franalysis-frequency-stop) - guide p. 280
- [`:FRANalysis:RUN`](#franalysis-run) - guide p. 281
- [`:FRANalysis:SOURce:INPut`](#franalysis-source-input) - guide p. 282
- [`:FRANalysis:SOURce:OUTPut`](#franalysis-source-output) - guide p. 283
- [`:FRANalysis:SWEep:POINts`](#franalysis-sweep-points) - guide p. 284
- [`:FRANalysis:TRACe`](#franalysis-trace) - guide p. 285
- [`:FRANalysis:WGEN:LOAD`](#franalysis-wgen-load) - guide p. 286
- [`:FRANalysis:WGEN:VOLTage`](#franalysis-wgen-voltage) - guide p. 287
- [`:FUNCtion:DISPlay`](#function-display) - guide p. 292
- [`:FUNCtion[:FFT]:CENTer`](#function-fft-center) - guide p. 293
- [`:FUNCtion[:FFT]:PHASe:REFerence`](#function-fft-phase-reference) - guide p. 294
- [`:FUNCtion[:FFT]:SPAN`](#function-fft-span) - guide p. 295
- [`:FUNCtion[:FFT]:VTYPe`](#function-fft-vtype) - guide p. 296
- [`:FUNCtion[:FFT]:WINDow`](#function-fft-window) - guide p. 297
- [`:FUNCtion:FREQuency:LOWPass`](#function-frequency-lowpass) - guide p. 298
- [`:FUNCtion:GOFT:OPERation`](#function-goft-operation) - guide p. 299
- [`:FUNCtion:GOFT:SOURce1`](#function-goft-source1) - guide p. 300
- [`:FUNCtion:GOFT:SOURce2`](#function-goft-source2) - guide p. 301
- [`:FUNCtion:OFFSet`](#function-offset) - guide p. 302
- [`:FUNCtion:OPERation`](#function-operation) - guide p. 303
- [`:FUNCtion:RANGe`](#function-range) - guide p. 305
- [`:FUNCtion:REFerence`](#function-reference) - guide p. 306
- [`:FUNCtion:SCALe`](#function-scale) - guide p. 307
- [`:FUNCtion:SOURce1`](#function-source1) - guide p. 308
- [`:FUNCtion:SOURce2`](#function-source2) - guide p. 309
- [`:HARDcopy:AREA`](#hardcopy-area) - guide p. 313
- [`:HARDcopy:APRinter`](#hardcopy-aprinter) - guide p. 314
- [`:HARDcopy:FACTors`](#hardcopy-factors) - guide p. 315
- [`:HARDcopy:FFEed`](#hardcopy-ffeed) - guide p. 316
- [`:HARDcopy:INKSaver`](#hardcopy-inksaver) - guide p. 317
- [`:HARDcopy:LAYout`](#hardcopy-layout) - guide p. 318
- [`:HARDcopy:PALette`](#hardcopy-palette) - guide p. 319
- [`:HARDcopy:PRINter:LIST`](#hardcopy-printer-list) - guide p. 320
- [`:HARDcopy:STARt`](#hardcopy-start) - guide p. 321
- [`:MARKer:MODE`](#marker-mode) - guide p. 326
- [`:MARKer:X1Position`](#marker-x1position) - guide p. 327
- [`:MARKer:X1Y1source`](#marker-x1y1source) - guide p. 328
- [`:MARKer:X2Position`](#marker-x2position) - guide p. 329
- [`:MARKer:X2Y2source`](#marker-x2y2source) - guide p. 330
- [`:MARKer:XDELta`](#marker-xdelta) - guide p. 331
- [`:MARKer:XUNits`](#marker-xunits) - guide p. 332
- [`:MARKer:XUNits:USE`](#marker-xunits-use) - guide p. 333
- [`:MARKer:Y1Position`](#marker-y1position) - guide p. 334
- [`:MARKer:Y2Position`](#marker-y2position) - guide p. 335
- [`:MARKer:YDELta`](#marker-ydelta) - guide p. 336
- [`:MARKer:YUNits`](#marker-yunits) - guide p. 337
- [`:MARKer:YUNits:USE`](#marker-yunits-use) - guide p. 338
- [`:MEASure:ALL`](#measure-all) - guide p. 349
- [`:MEASure:BRATe`](#measure-brate) - guide p. 350
- [`:MEASure:CLEar`](#measure-clear) - guide p. 351
- [`:MEASure:COUNter`](#measure-counter) - guide p. 352
- [`:MEASure:DEFine`](#measure-define) - guide p. 353
- [`:MEASure:DELay`](#measure-delay) - guide p. 356
- [`:MEASure:DUTYcycle`](#measure-dutycycle) - guide p. 358
- [`:MEASure:FALLtime`](#measure-falltime) - guide p. 359
- [`:MEASure:FREQuency`](#measure-frequency) - guide p. 360
- [`:MEASure:NDUTy`](#measure-nduty) - guide p. 361
- [`:MEASure:NWIDth`](#measure-nwidth) - guide p. 362
- [`:MEASure:OVERshoot`](#measure-overshoot) - guide p. 363
- [`:MEASure:PERiod`](#measure-period) - guide p. 365
- [`:MEASure:PHASe`](#measure-phase) - guide p. 366
- [`:MEASure:PREShoot`](#measure-preshoot) - guide p. 367
- [`:MEASure:PWIDth`](#measure-pwidth) - guide p. 368
- [`:MEASure:RESults`](#measure-results) - guide p. 369
- [`:MEASure:RISetime`](#measure-risetime) - guide p. 370
- [`:MEASure:SDEViation`](#measure-sdeviation) - guide p. 371
- [`:MEASure:SHOW`](#measure-show) - guide p. 372
- [`:MEASure:SOURce`](#measure-source) - guide p. 373
- [`:MEASure:TEDGe`](#measure-tedge) - guide p. 375
- [`:MEASure:TVALue`](#measure-tvalue) - guide p. 377
- [`:MEASure:VAMPlitude`](#measure-vamplitude) - guide p. 379
- [`:MEASure:VAVerage`](#measure-vaverage) - guide p. 380
- [`:MEASure:VBASe`](#measure-vbase) - guide p. 381
- [`:MEASure:VMAX`](#measure-vmax) - guide p. 382
- [`:MEASure:VMIN`](#measure-vmin) - guide p. 383
- [`:MEASure:VPP`](#measure-vpp) - guide p. 384
- [`:MEASure:VRMS`](#measure-vrms) - guide p. 385
- [`:MEASure:VTIMe`](#measure-vtime) - guide p. 386
- [`:MEASure:VTOP`](#measure-vtop) - guide p. 387
- [`:MEASure:WINDow`](#measure-window) - guide p. 388
- [`:MEASure:XMAX`](#measure-xmax) - guide p. 389
- [`:MEASure:XMIN`](#measure-xmin) - guide p. 390
- [`:MTESt:ALL`](#mtest-all) - guide p. 396
- [`:MTESt:AMASk:CREate`](#mtest-amask-create) - guide p. 397
- [`:MTESt:AMASk:SOURce`](#mtest-amask-source) - guide p. 398
- [`:MTESt:AMASk:UNITs`](#mtest-amask-units) - guide p. 399
- [`:MTESt:AMASk:XDELta`](#mtest-amask-xdelta) - guide p. 400
- [`:MTESt:AMASk:YDELta`](#mtest-amask-ydelta) - guide p. 401
- [`:MTESt:COUNt:FWAVeforms`](#mtest-count-fwaveforms) - guide p. 402
- [`:MTESt:COUNt:RESet`](#mtest-count-reset) - guide p. 403
- [`:MTESt:COUNt:TIME`](#mtest-count-time) - guide p. 404
- [`:MTESt:COUNt:WAVeforms`](#mtest-count-waveforms) - guide p. 405
- [`:MTESt:DATA`](#mtest-data) - guide p. 406
- [`:MTESt:DELete`](#mtest-delete) - guide p. 407
- [`:MTESt:ENABle`](#mtest-enable) - guide p. 408
- [`:MTESt:LOCK`](#mtest-lock) - guide p. 409
- [`:MTESt:RMODe`](#mtest-rmode) - guide p. 410
- [`:MTESt:RMODe:FACTion:MEASure`](#mtest-rmode-faction-measure) - guide p. 411
- [`:MTESt:RMODe:FACTion:PRINt`](#mtest-rmode-faction-print) - guide p. 412
- [`:MTESt:RMODe:FACTion:SAVE`](#mtest-rmode-faction-save) - guide p. 413
- [`:MTESt:RMODe:FACTion:STOP`](#mtest-rmode-faction-stop) - guide p. 414
- [`:MTESt:RMODe:SIGMa`](#mtest-rmode-sigma) - guide p. 415
- [`:MTESt:RMODe:TIME`](#mtest-rmode-time) - guide p. 416
- [`:MTESt:RMODe:WAVeforms`](#mtest-rmode-waveforms) - guide p. 417
- [`:MTESt:SCALe:BIND`](#mtest-scale-bind) - guide p. 418
- [`:MTESt:SCALe:X1`](#mtest-scale-x1) - guide p. 419
- [`:MTESt:SCALe:XDELta`](#mtest-scale-xdelta) - guide p. 420
- [`:MTESt:SCALe:Y1`](#mtest-scale-y1) - guide p. 421
- [`:MTESt:SCALe:Y2`](#mtest-scale-y2) - guide p. 422
- [`:MTESt:SOURce`](#mtest-source) - guide p. 423
- [`:MTESt:TITLe`](#mtest-title) - guide p. 424
- [`:RECall:FILename`](#recall-filename) - guide p. 427
- [`:RECall:MASK[:STARt]`](#recall-mask-start) - guide p. 428
- [`:RECall:PWD`](#recall-pwd) - guide p. 429
- [`:RECall:SETup[:STARt]`](#recall-setup-start) - guide p. 430
- [`:RECall:WMEMory<r>[:STARt]`](#recall-wmemory-r-start) - guide p. 431
- [`:SAVE:FILename`](#save-filename) - guide p. 436
- [`:SAVE:IMAGe[:STARt]`](#save-image-start) - guide p. 437
- [`:SAVE:IMAGe:FACTors`](#save-image-factors) - guide p. 438
- [`:SAVE:IMAGe:FORMat`](#save-image-format) - guide p. 439
- [`:SAVE:IMAGe:INKSaver`](#save-image-inksaver) - guide p. 440
- [`:SAVE:IMAGe:PALette`](#save-image-palette) - guide p. 441
- [`:SAVE:MASK[:STARt]`](#save-mask-start) - guide p. 442
- [`:SAVE:MULTi[:STARt]`](#save-multi-start) - guide p. 443
- [`:SAVE:PWD`](#save-pwd) - guide p. 444
- [`:SAVE:SETup[:STARt]`](#save-setup-start) - guide p. 445
- [`:SAVE:WAVeform[:STARt]`](#save-waveform-start) - guide p. 446
- [`:SAVE:WAVeform:FORMat`](#save-waveform-format) - guide p. 447
- [`:SAVE:WAVeform:LENGth`](#save-waveform-length) - guide p. 448
- [`:SAVE:WAVeform:LENGth:MAX`](#save-waveform-length-max) - guide p. 449
- [`:SAVE:WAVeform:SEGMented`](#save-waveform-segmented) - guide p. 450
- [`:SAVE:WMEMory:SOURce`](#save-wmemory-source) - guide p. 451
- [`:SAVE:WMEMory[:STARt]`](#save-wmemory-start) - guide p. 452
- [`:SBUS<n>:DISPlay`](#sbus-n-display) - guide p. 456
- [`:SBUS<n>:MODE`](#sbus-n-mode) - guide p. 457
- [`:SBUS<n>:CAN Commands`](#sbus-n-can-commands) - guide p. 458
- [`:SBUS<n>:CAN:COUNt:ERRor`](#sbus-n-can-count-error) - guide p. 460
- [`:SBUS<n>:CAN:COUNt:OVERload`](#sbus-n-can-count-overload) - guide p. 461
- [`:SBUS<n>:CAN:COUNt:RESet`](#sbus-n-can-count-reset) - guide p. 462
- [`:SBUS<n>:CAN:COUNt:TOTal`](#sbus-n-can-count-total) - guide p. 463
- [`:SBUS<n>:CAN:COUNt:UTILization`](#sbus-n-can-count-utilization) - guide p. 464
- [`:SBUS<n>:CAN:SAMPlepoint`](#sbus-n-can-samplepoint) - guide p. 465
- [`:SBUS<n>:CAN:SIGNal:BAUDrate`](#sbus-n-can-signal-baudrate) - guide p. 466
- [`:SBUS<n>:CAN:SIGNal:DEFinition`](#sbus-n-can-signal-definition) - guide p. 467
- [`:SBUS<n>:CAN:SOURce`](#sbus-n-can-source) - guide p. 468
- [`:SBUS<n>:CAN:TRIGger`](#sbus-n-can-trigger) - guide p. 469
- [`:SBUS<n>:CAN:TRIGger:PATTern:DATA`](#sbus-n-can-trigger-pattern-data) - guide p. 471
- [`:SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth`](#sbus-n-can-trigger-pattern-data-length) - guide p. 472
- [`:SBUS<n>:CAN:TRIGger:PATTern:ID`](#sbus-n-can-trigger-pattern-id) - guide p. 473
- [`:SBUS<n>:CAN:TRIGger:PATTern:ID:MODE`](#sbus-n-can-trigger-pattern-id-mode) - guide p. 474
- [`:SBUS<n>:IIC Commands`](#sbus-n-iic-commands) - guide p. 475
- [`:SBUS<n>:IIC:ASIZe`](#sbus-n-iic-asize) - guide p. 476
- [`:SBUS<n>:IIC[:SOURce]:CLOCk`](#sbus-n-iic-source-clock) - guide p. 477
- [`:SBUS<n>:IIC[:SOURce]:DATA`](#sbus-n-iic-source-data) - guide p. 478
- [`:SBUS<n>:IIC:TRIGger:PATTern:ADDRess`](#sbus-n-iic-trigger-pattern-address) - guide p. 479
- [`:SBUS<n>:IIC:TRIGger:PATTern:DATA`](#sbus-n-iic-trigger-pattern-data) - guide p. 480
- [`:SBUS<n>:IIC:TRIGger:PATTern:DATa2`](#sbus-n-iic-trigger-pattern-data2) - guide p. 481
- [`:SBUS<n>:IIC:TRIGger:QUALifier`](#sbus-n-iic-trigger-qualifier) - guide p. 482
- [`:SBUS<n>:IIC:TRIGger[:TYPE]`](#sbus-n-iic-trigger-type) - guide p. 483
- [`:SBUS<n>:LIN Commands`](#sbus-n-lin-commands) - guide p. 485
- [`:SBUS<n>:LIN:PARity`](#sbus-n-lin-parity) - guide p. 487
- [`:SBUS<n>:LIN:SAMPlepoint`](#sbus-n-lin-samplepoint) - guide p. 488
- [`:SBUS<n>:LIN:SIGNal:BAUDrate`](#sbus-n-lin-signal-baudrate) - guide p. 489
- [`:SBUS<n>:LIN:SOURce`](#sbus-n-lin-source) - guide p. 490
- [`:SBUS<n>:LIN:STANdard`](#sbus-n-lin-standard) - guide p. 491
- [`:SBUS<n>:LIN:SYNCbreak`](#sbus-n-lin-syncbreak) - guide p. 492
- [`:SBUS<n>:LIN:TRIGger`](#sbus-n-lin-trigger) - guide p. 493
- [`:SBUS<n>:LIN:TRIGger:ID`](#sbus-n-lin-trigger-id) - guide p. 494
- [`:SBUS<n>:LIN:TRIGger:PATTern:DATA`](#sbus-n-lin-trigger-pattern-data) - guide p. 495
- [`:SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth`](#sbus-n-lin-trigger-pattern-data-length) - guide p. 497
- [`:SBUS<n>:LIN:TRIGger:PATTern:FORMat`](#sbus-n-lin-trigger-pattern-format) - guide p. 498
- [`:SBUS<n>:SPI Commands`](#sbus-n-spi-commands) - guide p. 499
- [`:SBUS<n>:SPI:BITorder`](#sbus-n-spi-bitorder) - guide p. 501
- [`:SBUS<n>:SPI:CLOCk:SLOPe`](#sbus-n-spi-clock-slope) - guide p. 502
- [`:SBUS<n>:SPI:CLOCk:TIMeout`](#sbus-n-spi-clock-timeout) - guide p. 503
- [`:SBUS<n>:SPI:FRAMing`](#sbus-n-spi-framing) - guide p. 504
- [`:SBUS<n>:SPI:SOURce:CLOCk`](#sbus-n-spi-source-clock) - guide p. 505
- [`:SBUS<n>:SPI:SOURce:FRAMe`](#sbus-n-spi-source-frame) - guide p. 506
- [`:SBUS<n>:SPI:SOURce:MISO`](#sbus-n-spi-source-miso) - guide p. 507
- [`:SBUS<n>:SPI:SOURce:MOSI`](#sbus-n-spi-source-mosi) - guide p. 508
- [`:SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA`](#sbus-n-spi-trigger-pattern-miso-data) - guide p. 509
- [`:SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh`](#sbus-n-spi-trigger-pattern-miso-width) - guide p. 510
- [`:SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA`](#sbus-n-spi-trigger-pattern-mosi-data) - guide p. 511
- [`:SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh`](#sbus-n-spi-trigger-pattern-mosi-width) - guide p. 512
- [`:SBUS<n>:SPI:TRIGger:TYPE`](#sbus-n-spi-trigger-type) - guide p. 513
- [`:SBUS<n>:SPI:WIDTh`](#sbus-n-spi-width) - guide p. 514
- [`:SBUS<n>:UART Commands`](#sbus-n-uart-commands) - guide p. 515
- [`:SBUS<n>:UART:BASE`](#sbus-n-uart-base) - guide p. 517
- [`:SBUS<n>:UART:BAUDrate`](#sbus-n-uart-baudrate) - guide p. 518
- [`:SBUS<n>:UART:BITorder`](#sbus-n-uart-bitorder) - guide p. 519
- [`:SBUS<n>:UART:COUNt:ERRor`](#sbus-n-uart-count-error) - guide p. 520
- [`:SBUS<n>:UART:COUNt:RESet`](#sbus-n-uart-count-reset) - guide p. 521
- [`:SBUS<n>:UART:COUNt:RXFRames`](#sbus-n-uart-count-rxframes) - guide p. 522
- [`:SBUS<n>:UART:COUNt:TXFRames`](#sbus-n-uart-count-txframes) - guide p. 523
- [`:SBUS<n>:UART:FRAMing`](#sbus-n-uart-framing) - guide p. 524
- [`:SBUS<n>:UART:PARity`](#sbus-n-uart-parity) - guide p. 525
- [`:SBUS<n>:UART:POLarity`](#sbus-n-uart-polarity) - guide p. 526
- [`:SBUS<n>:UART:SOURce:RX`](#sbus-n-uart-source-rx) - guide p. 527
- [`:SBUS<n>:UART:SOURce:TX`](#sbus-n-uart-source-tx) - guide p. 528
- [`:SBUS<n>:UART:TRIGger:BASE`](#sbus-n-uart-trigger-base) - guide p. 529
- [`:SBUS<n>:UART:TRIGger:BURSt`](#sbus-n-uart-trigger-burst) - guide p. 530
- [`:SBUS<n>:UART:TRIGger:DATA`](#sbus-n-uart-trigger-data) - guide p. 531
- [`:SBUS<n>:UART:TRIGger:IDLE`](#sbus-n-uart-trigger-idle) - guide p. 532
- [`:SBUS<n>:UART:TRIGger:QUALifier`](#sbus-n-uart-trigger-qualifier) - guide p. 533
- [`:SBUS<n>:UART:TRIGger:TYPE`](#sbus-n-uart-trigger-type) - guide p. 534
- [`:SBUS<n>:UART:WIDTh`](#sbus-n-uart-width) - guide p. 535
- [`:SYSTem:DATE`](#system-date) - guide p. 539
- [`:SYSTem:DSP`](#system-dsp) - guide p. 540
- [`:SYSTem:ERRor`](#system-error) - guide p. 541
- [`:SYSTem:LOCK`](#system-lock) - guide p. 542
- [`:SYSTem:MENU`](#system-menu) - guide p. 543
- [`:SYSTem:PERSona[:MANufacturer]`](#system-persona-manufacturer) - guide p. 544
- [`:SYSTem:PERSona[:MANufacturer]:DEFault`](#system-persona-manufacturer-default) - guide p. 545
- [`:SYSTem:PRESet`](#system-preset) - guide p. 546
- [`:SYSTem:PROTection:LOCK`](#system-protection-lock) - guide p. 549
- [`:SYSTem:RLOGger`](#system-rlogger) - guide p. 550
- [`:SYSTem:RLOGger:DESTination`](#system-rlogger-destination) - guide p. 551
- [`:SYSTem:RLOGger:DISPlay`](#system-rlogger-display) - guide p. 552
- [`:SYSTem:RLOGger:FNAMe`](#system-rlogger-fname) - guide p. 553
- [`:SYSTem:RLOGger:STATe`](#system-rlogger-state) - guide p. 554
- [`:SYSTem:RLOGger:TRANsparent`](#system-rlogger-transparent) - guide p. 555
- [`:SYSTem:RLOGger:WMODe`](#system-rlogger-wmode) - guide p. 556
- [`:SYSTem:SETup`](#system-setup) - guide p. 557
- [`:SYSTem:TIME`](#system-time) - guide p. 559
- [`:TIMebase:MODE`](#timebase-mode) - guide p. 563
- [`:TIMebase:POSition`](#timebase-position) - guide p. 564
- [`:TIMebase:RANGe`](#timebase-range) - guide p. 565
- [`:TIMebase:REFerence`](#timebase-reference) - guide p. 566
- [`:TIMebase:SCALe`](#timebase-scale) - guide p. 567
- [`:TIMebase:VERNier`](#timebase-vernier) - guide p. 568
- [`:TIMebase:WINDow:POSition`](#timebase-window-position) - guide p. 569
- [`:TIMebase:WINDow:RANGe`](#timebase-window-range) - guide p. 570
- [`:TIMebase:WINDow:SCALe`](#timebase-window-scale) - guide p. 571
- [`:TRIGger:FORCe`](#trigger-force) - guide p. 576
- [`:TRIGger:HFReject`](#trigger-hfreject) - guide p. 577
- [`:TRIGger:HOLDoff`](#trigger-holdoff) - guide p. 578
- [`:TRIGger:LEVel:ASETup`](#trigger-level-asetup) - guide p. 579
- [`:TRIGger:LEVel:HIGH`](#trigger-level-high) - guide p. 580
- [`:TRIGger:LEVel:LOW`](#trigger-level-low) - guide p. 581
- [`:TRIGger:MODE`](#trigger-mode) - guide p. 582
- [`:TRIGger:NREJect`](#trigger-nreject) - guide p. 583
- [`:TRIGger:SWEep`](#trigger-sweep) - guide p. 584
- [`:TRIGger[:EDGE] Commands`](#trigger-edge-commands) - guide p. 585
- [`:TRIGger[:EDGE]:COUPling`](#trigger-edge-coupling) - guide p. 586
- [`:TRIGger[:EDGE]:LEVel`](#trigger-edge-level) - guide p. 587
- [`:TRIGger[:EDGE]:REJect`](#trigger-edge-reject) - guide p. 588
- [`:TRIGger[:EDGE]:SLOPe`](#trigger-edge-slope) - guide p. 589
- [`:TRIGger[:EDGE]:SOURce`](#trigger-edge-source) - guide p. 590
- [`:TRIGger:GLITch Commands`](#trigger-glitch-commands) - guide p. 591
- [`:TRIGger:GLITch:GREaterthan`](#trigger-glitch-greaterthan) - guide p. 592
- [`:TRIGger:GLITch:LESSthan`](#trigger-glitch-lessthan) - guide p. 593
- [`:TRIGger:GLITch:LEVel`](#trigger-glitch-level) - guide p. 594
- [`:TRIGger:GLITch:POLarity`](#trigger-glitch-polarity) - guide p. 595
- [`:TRIGger:GLITch:QUALifier`](#trigger-glitch-qualifier) - guide p. 596
- [`:TRIGger:GLITch:RANGe`](#trigger-glitch-range) - guide p. 597
- [`:TRIGger:GLITch:SOURce`](#trigger-glitch-source) - guide p. 598
- [`:TRIGger:PATTern Commands`](#trigger-pattern-commands) - guide p. 599
- [`:TRIGger:PATTern`](#trigger-pattern) - guide p. 600
- [`:TRIGger:PATTern:FORMat`](#trigger-pattern-format) - guide p. 602
- [`:TRIGger:PATTern:QUALifier`](#trigger-pattern-qualifier) - guide p. 603
- [`:TRIGger:SHOLd Commands`](#trigger-shold-commands) - guide p. 604
- [`:TRIGger:SHOLd:SLOPe`](#trigger-shold-slope) - guide p. 605
- [`:TRIGger:SHOLd:SOURce:CLOCk`](#trigger-shold-source-clock) - guide p. 606
- [`:TRIGger:SHOLd:SOURce:DATA`](#trigger-shold-source-data) - guide p. 607
- [`:TRIGger:SHOLd:TIME:HOLD`](#trigger-shold-time-hold) - guide p. 608
- [`:TRIGger:SHOLd:TIME:SETup`](#trigger-shold-time-setup) - guide p. 609
- [`:TRIGger:TRANsition Commands`](#trigger-transition-commands) - guide p. 610
- [`:TRIGger:TRANsition:QUALifier`](#trigger-transition-qualifier) - guide p. 611
- [`:TRIGger:TRANsition:SLOPe`](#trigger-transition-slope) - guide p. 612
- [`:TRIGger:TRANsition:SOURce`](#trigger-transition-source) - guide p. 613
- [`:TRIGger:TRANsition:TIME`](#trigger-transition-time) - guide p. 614
- [`:TRIGger:TV Commands`](#trigger-tv-commands) - guide p. 615
- [`:TRIGger:TV:LINE`](#trigger-tv-line) - guide p. 616
- [`:TRIGger:TV:MODE`](#trigger-tv-mode) - guide p. 617
- [`:TRIGger:TV:POLarity`](#trigger-tv-polarity) - guide p. 618
- [`:TRIGger:TV:SOURce`](#trigger-tv-source) - guide p. 619
- [`:TRIGger:TV:STANdard`](#trigger-tv-standard) - guide p. 620
- [`:WAVeform:BYTeorder`](#waveform-byteorder) - guide p. 628
- [`:WAVeform:COUNt`](#waveform-count) - guide p. 629
- [`:WAVeform:DATA`](#waveform-data) - guide p. 630
- [`:WAVeform:FORMat`](#waveform-format) - guide p. 632
- [`:WAVeform:POINts`](#waveform-points) - guide p. 633
- [`:WAVeform:POINts:MODE`](#waveform-points-mode) - guide p. 635
- [`:WAVeform:PREamble`](#waveform-preamble) - guide p. 637
- [`:WAVeform:SEGMented:COUNt`](#waveform-segmented-count) - guide p. 640
- [`:WAVeform:SEGMented:TTAG`](#waveform-segmented-ttag) - guide p. 641
- [`:WAVeform:SOURce`](#waveform-source) - guide p. 642
- [`:WAVeform:SOURce:SUBSource`](#waveform-source-subsource) - guide p. 646
- [`:WAVeform:TYPE`](#waveform-type) - guide p. 647
- [`:WAVeform:UNSigned`](#waveform-unsigned) - guide p. 648
- [`:WAVeform:VIEW`](#waveform-view) - guide p. 649
- [`:WAVeform:XINCrement`](#waveform-xincrement) - guide p. 650
- [`:WAVeform:XORigin`](#waveform-xorigin) - guide p. 651
- [`:WAVeform:XREFerence`](#waveform-xreference) - guide p. 652
- [`:WAVeform:YINCrement`](#waveform-yincrement) - guide p. 653
- [`:WAVeform:YORigin`](#waveform-yorigin) - guide p. 654
- [`:WAVeform:YREFerence`](#waveform-yreference) - guide p. 655
- [`:WGEN:FREQuency`](#wgen-frequency) - guide p. 660
- [`:WGEN:FUNCtion`](#wgen-function) - guide p. 661
- [`:WGEN:FUNCtion:PULSe:WIDTh`](#wgen-function-pulse-width) - guide p. 664
- [`:WGEN:FUNCtion:RAMP:SYMMetry`](#wgen-function-ramp-symmetry) - guide p. 665
- [`:WGEN:FUNCtion:SQUare:DCYCle`](#wgen-function-square-dcycle) - guide p. 666
- [`:WGEN:MODulation:AM:DEPTh`](#wgen-modulation-am-depth) - guide p. 667
- [`:WGEN:MODulation:AM:FREQuency`](#wgen-modulation-am-frequency) - guide p. 668
- [`:WGEN:MODulation:FM:DEViation`](#wgen-modulation-fm-deviation) - guide p. 669
- [`:WGEN:MODulation:FM:FREQuency`](#wgen-modulation-fm-frequency) - guide p. 670
- [`:WGEN:MODulation:FSKey:FREQuency`](#wgen-modulation-fskey-frequency) - guide p. 671
- [`:WGEN:MODulation:FSKey:RATE`](#wgen-modulation-fskey-rate) - guide p. 672
- [`:WGEN:MODulation:FUNCtion`](#wgen-modulation-function) - guide p. 673
- [`:WGEN:MODulation:FUNCtion:RAMP:SYMMetry`](#wgen-modulation-function-ramp-symmetry) - guide p. 674
- [`:WGEN:MODulation:NOISe`](#wgen-modulation-noise) - guide p. 675
- [`:WGEN:MODulation:STATe`](#wgen-modulation-state) - guide p. 676
- [`:WGEN:MODulation:TYPE`](#wgen-modulation-type) - guide p. 677
- [`:WGEN:OUTPut`](#wgen-output) - guide p. 679
- [`:WGEN:OUTPut:LOAD`](#wgen-output-load) - guide p. 680

## Command details

<a id="cls"></a>
### `*CLS`

Guide page: 111.

#### Guide page 111

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 111
 
*CLS (Clear Status)
 (see page 786)
Command Syntax *CLS
The *CLS common command clears the status data structures, the device-defined 
error queue, and the Request-for-OPC flag.
See Also ??"Introduction to Common (*) Commands" on page 109
??"*STB (Read Status Byte)" on page 127
??"*ESE (Standard Event Status Enable)" on page 112
??"*ESR (Standard Event Status Register)" on page 114
??"*SRE (Service Request Enable)" on page 125
??":SYSTem:ERRor" on page 541
NOTE If the *CLS command immediately follows a program message terminator, the output queue and the MAV (message available) bit are cleared.


<a id="ese"></a>
### `*ESE`

Guide page: 112.

#### Guide page 112

112 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands
 
*ESE (Standard Event Status Enable)
 (see page 786)
Command Syntax *ESE <mask_argument>
<mask_argument> ::= integer from 0 to 255
The *ESE common command sets the bits in the Standard Event Status Enable 
Register. The Standard Event Status Enable Register contains a mask value for the 
bits to be enabled in the Standard Event Status Register. A "1" in the Standard 
Event Status Enable Register enables the corresponding bit in the Standard Event 
Status Register. A zero disables the bit.
To ESB bit in
Status Byte
Register
Standard Event
Status Enable
(Mask) Register
Standard Event
Status Register*ESR?
*ESE
*ESE?
PON URQ EXE DDE QYE RQL OPCCM E
OR
10234567
128 64 16 8 4 2 132

#### Guide page 113

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 113
 
Query Syntax *ESE?
The *ESE? query returns the current contents of the Standard Event Status Enable 
Register.
Return Format <mask_argument><NL>
<mask_argument> ::= 0,..,255; an integer in NR1 format.
See Also ??"Introduction to Common (*) Commands" on page 109
??"*ESR (Standard Event Status Register)" on page 114
??"*OPC (Operation Complete)" on page 118
??"*CLS (Clear Status)" on page 111
Table 40 Standard Event Status Enable (ESE)
Bit Name Description When Set (1 = High = True), Enables:
7 PON Power On Event when an OFF to ON transition occurs.
6 URQ User Request Event when a front-panel key is pressed.
5 CME Command Error Event when a command error is detected.
4 EXE Execution Error Event when an execution error is detected.
3 DDE Device Dependent Error Event when a device-dependent error is detected.
2 QYE Query Error Event when a query error is detected.
1 RQL Request Control Event when the device is requesting control. (Not 
used.)
0 OPC Operation Complete Event when an operation is complete.


<a id="esr"></a>
### `*ESR`

Guide page: 114.

#### Guide page 114

114 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands
 
*ESR (Standard Event Status Register)
 (see page 786)
Query Syntax *ESR?
The *ESR? query returns the contents of the Standard Event Status Register. When 
you read the Event Status Register, the value returned is the total bit weights of all 
of the bits that are high at the time you read the byte. Reading the register clears 
the Event Status Register.
The following table shows bit weight, name, and condition for each bit.
Table 41 Standard Event Status Register (ESR)
Bit Name Description When Set (1 = High = True), Indicates:
7 PON Power On An OFF to ON transition has occurred.
6 URQ User Request A front-panel key has been pressed.
5 CME Command Error A command error has been detected.
4 EXE Execution Error An execution error has been detected.
3 DDE Device Dependent Error A device-dependent error has been detected.
2 QYE Query Error A query error has been detected.
1 RQL Request Control The device is requesting control. (Not used.)
0 OPC Operation Complete Operation is complete.
To ESB bit in
Status Byte
Register
Standard Event
Status Enable
(Mask) Register
Standard Event
Status Register*ESR?
*ESE
*ESE?
PON URQ EXE DDE QYE RQL OPCCM E
OR
10234567
128 64 16 8 4 2 132

#### Guide page 115

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 115
 
Return Format <status><NL>
<status> ::= 0,..,255; an integer in NR1 format.
See Also ??"Introduction to Common (*) Commands" on page 109
??"*ESE (Standard Event Status Enable)" on page 112
??"*OPC (Operation Complete)" on page 118
??"*CLS (Clear Status)" on page 111
??":SYSTem:ERRor" on page 541
NOTE Reading the Standard Event Status Register clears it. High or 1 indicates the bit is true.


<a id="idn"></a>
### `*IDN`

Guide page: 116.

#### Guide page 116

116 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands
 
*IDN (Identification Number)
 (see page 786)
Query Syntax *IDN?
The *IDN? query identifies the instrument type and software version.
Return Format <manufacturer_string>,<model>,<serial_number>,X.XX.XX <NL>
<manufacturer_string> ::= KEYSIGHT TECHNOLOGIES
<model> ::= the model number of the instrument
<serial_number> ::= the serial number of the instrument
X.XX.XX ::= the software revision of the instrument
See Also ??"Introduction to Common (*) Commands" on page 109
??"*OPT (Option Identification)" on page 119
??":SYSTem:PERSona[:MANufacturer]" on page 544
??":SYSTem:PERSona[:MANufacturer]:DEFault" on page 545


<a id="lrn"></a>
### `*LRN`

Guide page: 117.

#### Guide page 117

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 117
 
*LRN (Learn Device Setup)
 (see page 786)
Query Syntax *LRN?
The *LRN? query result contains the current state of the instrument. This query is 
similar to the :SYSTem:SETup? (see page 557) query, except that it contains 
":SYST:SET " before the binary block data. The query result is a valid command 
that can be used to restore instrument settings at a later time.
Return Format <learn_string><NL>
<learn_string> ::= :SYST:SET <setup_data>
<setup_data> ::= binary block data in IEEE 488.2 # format
<learn string> specifies the current instrument setup. The block size is subject to 
change with different firmware revisions.
See Also ??"Introduction to Common (*) Commands" on page 109
??"*RCL (Recall)" on page 120
??"*SAV (Save)" on page 124
??":SYSTem:SETup" on page 557
NOTE The *LRN? query return format has changed from previous Keysight oscilloscopes to match the IEEE 488.2 specification which says that the query result must contain ":SYST:SET " before 
the binary block data.


<a id="opc"></a>
### `*OPC`

Guide page: 118.

#### Guide page 118

118 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands
 
*OPC (Operation Complete)
 (see page 786)
Command Syntax *OPC
The *OPC command sets the operation complete bit in the Standard Event Status 
Register when all pending device operations have finished.
Query Syntax *OPC?
The *OPC? query places an ASCII "1" in the output queue when all pending device 
operations have completed. The interface hangs until this query returns.
Return Format <complete><NL>
<complete> ::= 1
See Also ??"Introduction to Common (*) Commands" on page 109
??"*ESE (Standard Event Status Enable)" on page 112
??"*ESR (Standard Event Status Register)" on page 114
??"*CLS (Clear Status)" on page 111


<a id="opt"></a>
### `*OPT`

Guide page: 119.

#### Guide page 119

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 119
 
*OPT (Option Identification)
 (see page 786)
Query Syntax *OPT?
The *OPT? query reports the options installed in the instrument. This query returns 
a string that identifies the module and its software revision level.
Return Format 0,0,<license info>
<license info> ::= <All field>, <reserved>, <reserved>, <reserved>,
<Memory>, <Low Speed Serial>, <Automotive Serial>, <reserved>,
<reserved>, <reserved>, <Segmented Memory>, <Mask Test>, <reserved>,
<Bandwidth>, <reserved>, <reserved>, <reserved>, <reserved>,
<reserved>, <reserved>, <Educator's Kit>, <Waveform Generator>,
<reserved>, <reserved>, <reserved>, <reserved>, <reserved>,
<reserved>, <reserved>, <Digital Voltmeter>, <reserved>, <reserved>,
<reserved>, <Remote Command Logging>, <reserved>, <reserved>,
<reserved>
<All field> ::= {0 | All}
<reserved> ::= 0
<Memory> ::= {0 | MEMUP}
<Low Speed Serial> ::= {0 | EMBD}
<Automotive Serial> ::= {0 | AUTO}
<Segmented Memory> ::= {0 | SGM}
<Mask Test> ::= {0 | MASK}
<Bandwidth> ::= {0 | BW10}
<Educator's Kit> ::= {0 | EDK}
<Waveform Generator> ::= {0 | WAVEGEN}
<Digital Voltmeter> ::= {0 | DVM}
<Remote Command Logging> ::= {0 | RML}
The *OPT? query returns the following:
See Also ??"Introduction to Common (*) Commands" on page 109
??"*IDN (Identification Number)" on page 116
Module Module Id
No modules attached 0,0,0,0,0,0,0,0,0,0,0,0,0,SGM,MASK,0,0,0,0,0,0,0,0,EDK,WAVEGEN,0,0,0,
0,0,0,0,0,0,0,0,RML,0,0,0


<a id="rcl"></a>
### `*RCL`

Guide page: 120.

#### Guide page 120

120 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands
 
*RCL (Recall)
 (see page 786)
Command Syntax *RCL <value>
<value> ::= {0|1|2|3|4|5|6|7|8|9}
The *RCL command restores the state of the instrument from the specified 
save/recall register.
See Also ??"Introduction to Common (*) Commands" on page 109
??"*SAV (Save)" on page 124


<a id="rst"></a>
### `*RST`

Guide page: 121.

#### Guide page 121

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 121
 
*RST (Reset)
 (see page 786)
Command Syntax *RST
The *RST command places the instrument in a known state. This is the same as 
pressing [Save/Recall] > Default/Erase > Factory Default on the front panel.
When you perform a factory default setup, there are no user settings that remain 
unchanged. To perform the equivalent of the front panel's [Default Setup] key, 
where some user settings (like preferences) remain unchanged, use the 
:SYSTem:PRESet command.
Reset conditions are:
Acquire Menu
Mode Normal
Averaging Off
# Averages 8
Analog Channel Menu
Channel 1 On
Channel 2 Off
Volts/division 5.00 V
Offset 0.00
Coupling DC
Probe attenuation 10:1
Vernier Off
Invert Off
BW limit Off
Impedance 1 M Ohm (cannot be changed)
Units Volts
Skew 0
Cursor Menu
Source Channel 1

#### Guide page 122

122 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands
 
Display Menu
Persistence Off
Grid 20%
Quick Meas Menu
Source Channel 1
Run Control
Scope is running
Time Base Menu
Main time/division 100 us
Main time base delay 0.00 s
Delay time/division 500 ns
Delay time base delay 0.00 s
Reference center
Mode main
Vernier Off
Trigger Menu
Type Edge
Mode Auto
Coupling dc
Source Channel 1
Level 0.0 V
Slope Positive
HF Reject and noise reject Off
Holdoff 60 ns
External probe attenuation 10:1
External Units Volts
External Impedance 1 M Ohm (cannot be changed)

#### Guide page 123

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 123
 
See Also ??"Introduction to Common (*) Commands" on page 109
??":SYSTem:PRESet" on page 546
Example Code ' RESET - This command puts the oscilloscope into a known state.
' This statement is very important for programs to work as expected.
' Most of the following initialization commands are initialized by
' *RST. It is not necessary to reinitialize them unless the default
' setting is not suitable for your application.
myScope.WriteString "*RST" ' Reset the oscilloscope to the defaults.
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="sav"></a>
### `*SAV`

Guide page: 124.

#### Guide page 124

124 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands
 
*SAV (Save)
 (see page 786)
Command Syntax *SAV <value>
<value> ::= {0|1|2|3|4|5|6|7|8|9}
The *SAV command stores the current state of the instrument in a save register. 
The data parameter specifies the register where the data will be saved.
See Also ??"Introduction to Common (*) Commands" on page 109
??"*RCL (Recall)" on page 120


<a id="sre"></a>
### `*SRE`

Guide page: 125.

#### Guide page 125

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 125
 
*SRE (Service Request Enable)
 (see page 786)
Command Syntax *SRE <mask>
<mask> ::= integer with values defined in the following table.
The *SRE command sets the bits in the Service Request Enable Register. The 
Service Request Enable Register contains a mask value for the bits to be enabled 
in the Status Byte Register. A one in the Service Request Enable Register enables 
the corresponding bit in the Status Byte Register. A zero disables the bit.
From
Operati on
Status
Registers
10234567

OPER TRGMAVESBRQS / MSS
TRG
Reg TER? Trigger Event Register
*SRE
*SRE?
*STB? Statu s Byte Register
Service Request Enable
(Mask) Register
Outp ut
Queue
SRQ
From
Standard
Event
Status
Registers
USRMSG
Service Request
OR

#### Guide page 126

126 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands
 
Query Syntax *SRE?
The *SRE? query returns the current value of the Service Request Enable Register.
Return Format <mask><NL>
<mask> ::= sum of all bits that are set, 0,..,255;
an integer in NR1 format
See Also ??"Introduction to Common (*) Commands" on page 109
??"*STB (Read Status Byte)" on page 127
??"*CLS (Clear Status)" on page 111
Table 42 Service Request Enable Register (SRE)
Bit Name Description When Set (1 = High = True), Enables:
7 OPER Operation Status Register Interrupts when enabled conditions in the 
Operation Status Register (OPER) occur.
6 --- --- (Not used.)
5 ESB Event Status Bit Interrupts when enabled conditions in the Standard 
Event Status Register (ESR) occur.
4 MAV Message Available Interrupts when messages are in the Output Queue.
3 --- --- (Not used.)
2 MSG Message Interrupts when an advisory has been displayed on 
the oscilloscope.
1 USR User Event Interrupts when enabled user event conditions 
occur.
0 TRG Trigger Interrupts when a trigger occurs.


<a id="stb"></a>
### `*STB`

Guide page: 127.

#### Guide page 127

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 127
 
*STB (Read Status Byte)
 (see page 786)
Query Syntax *STB?
The *STB? query returns the current value of the instrument's status byte. The MSS 
(Master Summary Status) bit is reported on bit 6 instead of the RQS (request 
service) bit. The MSS indicates whether or not the device has at least one reason 
for requesting service.
Return Format <value><NL>
<value> ::= 0,..,255; an integer in NR1 format
From
Operati on
Status
Registers
10234567

OPER TRGMAVESBRQS / MSS
TRG
Reg TER? Trigger Event Register
*SRE
*SRE?
*STB? Statu s Byte Register
Service Request Enable
(Mask) Register
Outp ut
Queue
SRQ
From
Standard
Event
Status
Registers
USRMSG
Service Request
OR

#### Guide page 128

128 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands
 
See Also ??"Introduction to Common (*) Commands" on page 109
??"*SRE (Service Request Enable)" on page 125
Table 43 Status Byte Register (STB)
Bit Name Description When Set (1 = High = True), Indicates:
7 OPER Operation Status Register An enabled condition in the Operation Status 
Register (OPER) has occurred.
6 RQS Request Service When polled, that the device is requesting service.
MSS Master Summary Status When read (by *STB?), whether the device has a 
reason for requesting service.
5 ESB Event Status Bit An enabled condition in the Standard Event Status 
Register (ESR) has occurred.
4 MAV Message Available There are messages in the Output Queue.
3 --- --- (Not used, always 0.)
2 MSG Message An advisory has been displayed on the 
oscilloscope.
1 USR User Event An enabled user event condition has occurred.
0 TRG Trigger A trigger has occurred.
NOTE To read the instrument's status byte with RQS reported on bit 6, use the interface Serial Poll.


<a id="trg"></a>
### `*TRG`

Guide page: 129.

#### Guide page 129

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 129
 
*TRG (Trigger)
 (see page 786)
Command Syntax *TRG
The *TRG command has the same effect as the :DIGitize command with no 
parameters.
See Also ??"Introduction to Common (*) Commands" on page 109
??":DIGitize" on page 143
??":RUN" on page 159
??":STOP" on page 163


<a id="tst"></a>
### `*TST`

Guide page: 130.

#### Guide page 130

130 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands
 
*TST (Self Test)
 (see page 786)
Query Syntax *TST?
The *TST? query performs a self-test on the instrument. The result of the test is 
placed in the output queue. A zero indicates the test passed and a non-zero 
indicates the test failed. If the test fails, refer to the troubleshooting section of the 
Service Guide.
Return Format <result><NL>
<result> ::= 0 or non-zero value; an integer in NR1 format
See Also ??"Introduction to Common (*) Commands" on page 109


<a id="wai"></a>
### `*WAI`

Guide page: 131.

#### Guide page 131

Common (*) Commands 5
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 131
 
*WAI (Wait To Continue)
 (see page 786)
Command Syntax *WAI
The *WAI command has no function in the oscilloscope, but is parsed for 
compatibility with other instruments.
See Also ??"Introduction to Common (*) Commands" on page 109

#### Guide page 132

132 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
5 Common (*) Commands

#### Guide page 133

133
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
6 Root (:) Commands
Control many of the basic functions of the oscilloscope and reside at the root level 
of the command tree. See "Introduction to Root (:) Commands" on page 135.
Table 44 Root (:) Commands Summary
Command Query Options and Query Returns
n/a :AER? (see page 136) {0 | 1}; an integer in NR1 format
:AUToscale 
[<source>[,..,<source
>]] (see page 137)
n/a <source> ::= CHANnel<n>
<source> can be repeated up to 5 
times
<n> ::= 1 to (# analog channels) 
in NR1 format
:AUToscale:AMODE 
<value> (see page 139)
:AUToscale:AMODE? 
(see page 139)
<value> ::= {NORMal | CURRent}}
:AUToscale:CHANnels 
<value> (see page 140)
:AUToscale:CHANnels? 
(see page 140)
<value> ::= {ALL | DISPlayed}}
:AUToscale:FDEBug {{0 
| OFF} | {1 | ON}} 
(see page 141)
:AUToscale:FDEBug? 
(see page 141)
{0 | 1}
:BLANk [<source>] 
(see page 142)
n/a <source> ::= {CHANnel<n> | 
FUNCtion | MATH | FFT | 
WMEMory<r> | ABUS}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1 to (# ref waveforms) in 
NR1 format
:DIGitize 
[<source>[,..,<source
>]] (see page 143)
n/a <source> ::= {CHANnel<n> | 
FUNCtion | MATH | FFT | ABUS}
<source> can be repeated up to 5 
times
<n> ::= 1 to (# analog channels) 
in NR1 format

#### Guide page 134

134 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:MTEenable <n> (see 
page 144)
:MTEenable? (see 
page 144)
<n> ::= 16-bit integer in NR1 
format
n/a :MTERegister[:EVENt]? 
(see page 146)
<n> ::= 16-bit integer in NR1 
format
:OPEE <n> (see 
page 148)
:OPEE? (see page 149) <n> ::= 15-bit integer in NR1 
format
n/a :OPERregister:CONDiti
on? (see page 150)
<n> ::= 15-bit integer in NR1 
format
n/a :OPERegister[:EVENt]? 
(see page 152)
<n> ::= 15-bit integer in NR1 
format
:OVLenable <mask> 
(see page 154)
:OVLenable? (see 
page 154)
<mask> ::= 16-bit integer in NR1 
format as shown:
Bit Weight Input
--- ------ ----------
10 1024 Ext Trigger Fault
9 512 Channel 4 Fault
8 256 Channel 3 Fault
7 128 Channel 2 Fault
6 64 Channel 1 Fault
4 16 Ext Trigger OVL
3 8 Channel 4 OVL
2 4 Channel 3 OVL
1 2 Channel 2 OVL
0 1 Channel 1 OVL
n/a :OVLRegister? (see 
page 156)
<value> ::= integer in NR1 
format. See OVLenable for <value>
:PRINt [<options>] 
(see page 158)
n/a <options> ::= [<print 
option>][,..,<print option>]
<print option> ::= {COLor | 
GRAYscale | PRINter0 | PRINter1 | 
BMP8bit | BMP | PNG | NOFactors | 
FACTors}
<print option> can be repeated up 
to 5 times.
:RUN (see page 159) n/a n/a
n/a :SERial (see page 160) <return value> ::= unquoted 
string containing serial number
:SINGle (see page 161) n/a n/a
Table 44 Root (:) Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 135

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 135
 
Introduction to
Root (:)
Commands
Root level commands control many of the basic operations of the instrument. 
These commands are always recognized by the parser if they are prefixed with a 
colon, regardless of current command tree position. After executing a root-level 
command, the parser is positioned at the root of the command tree.
n/a :STATus? <display> 
(see page 162)
{0 | 1}
<display> ::= {CHANnel<n> | 
FUNCtion | MATH | FFT | 
WMEMory<r> | ABUS}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1 to (# ref waveforms) in 
NR1 format
:STOP (see page 163) n/a n/a
n/a :TER? (see page 164) {0 | 1}
:VIEW <source> (see 
page 165)
n/a <source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1 to (# ref waveforms) in 
NR1 format
Table 44 Root (:) Commands Summary (continued)
Command Query Options and Query Returns


<a id="aer"></a>
### `:AER`

Guide page: 136.

#### Guide page 136

136 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:AER (Arm Event Register)
 (see page 786)
Query Syntax :AER?
The AER query reads the Arm Event Register. After the Arm Event Register is read, 
it is cleared. A "1" indicates the trigger system is in the armed state, ready to 
accept a trigger.
The Armed Event Register is summarized in the Wait Trig bit of the Operation 
Status Event Register. A Service Request can be generated when the Wait Trig bit 
transitions and the appropriate enable bits have been set in the Operation Status 
Enable Register (OPEE) and the Service Request Enable Register (SRE).
Return Format <value><NL>
<value> ::= {0 | 1}; an integer in NR1 format.
See Also ??"Introduction to Root (:) Commands" on page 135
??":OPEE (Operation Status Enable Register)" on page 148
??":OPERegister:CONDition (Operation Status Condition Register)" on page 150
??":OPERegister[:EVENt] (Operation Status Event Register)" on page 152
??"*STB (Read Status Byte)" on page 127
??"*SRE (Service Request Enable)" on page 125


<a id="autoscale"></a>
### `:AUToscale`

Guide page: 137.

#### Guide page 137

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 137
 
:AUToscale
 (see page 786)
Command Syntax :AUToscale
:AUToscale [<source>[,..,<source>]]
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) in NR1 format
The <source> parameter may be repeated up to 5 times.
The :AUToscale command evaluates all input signals and sets the correct 
conditions to display the signals. This is the same as pressing the [Auto Scale] key 
on the front panel.
If one or more sources are specified, those specified sources will be enabled and 
all others blanked. The autoscale channels mode (see ":AUToscale:CHANnels" on 
page 140) is set to DISPlayed channels. Then, the autoscale is performed.
When the :AUToscale command is sent, the following conditions are affected and 
actions are taken:
??Thresholds.
??Channels with activity around the trigger point are turned on, others are turned 
off.
??Channels are reordered on screen; analog channel 1 first, followed by the 
remaining analog channels.
??Delay is set to 0 seconds.
?㎡ime/Div.
The :AUToscale command does not affect the following conditions:
?﹩abel names.
??Trigger conditioning.
The :AUToscale command turns off the following items:
?＄ursors.
?﹪easurements.
?﹪ath waveforms.
??Reference waveforms.
??Zoomed (delayed) time base mode.
For further information on :AUToscale, see the User's Guide.
See Also ??"Introduction to Root (:) Commands" on page 135
??":AUToscale:CHANnels" on page 140

#### Guide page 138

138 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
??":AUToscale:AMODE" on page 139
Example Code ' AUTOSCALE - This command evaluates all the input signals and sets
' the correct conditions to display all of the active signals.
myScope.WriteString ":AUToscale" ' Same as pressing Auto Scale key.
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="autoscale-amode"></a>
### `:AUToscale:AMODE`

Guide page: 139.

#### Guide page 139

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 139
 
:AUToscale:AMODE
 (see page 786)
Command Syntax :AUToscale:AMODE <value>
<value> ::= {NORMal | CURRent}
The :AUTOscale:AMODE command specifies the acquisition mode that is set by 
subsequent :AUToscales.
??When NORMal is selected, an :AUToscale command sets the NORMal 
acquisition type and the RTIMe (real-time) acquisition mode.
??When CURRent is selected, the current acquisition type and mode are kept on 
subsequent :AUToscales.
Use the :ACQuire:TYPE and :ACQuire:MODE commands to set the acquisition type 
and mode.
Query Syntax :AUToscale:AMODE?
The :AUToscale:AMODE? query returns the autoscale acquire mode setting.
Return Format <value><NL>
<value> ::= {NORM | CURR}
See Also ??"Introduction to Root (:) Commands" on page 135
??":AUToscale" on page 137
??":AUToscale:CHANnels" on page 140
??":ACQuire:TYPE" on page 189
??":ACQuire:MODE" on page 181


<a id="autoscale-channels"></a>
### `:AUToscale:CHANnels`

Guide page: 140.

#### Guide page 140

140 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:AUToscale:CHANnels
 (see page 786)
Command Syntax :AUToscale:CHANnels <value>
<value> ::= {ALL | DISPlayed}
The :AUTOscale:CHANnels command specifies which channels will be displayed 
on subsequent :AUToscales.
??When ALL is selected, all channels that meet the requirements of :AUToscale 
will be displayed.
??When DISPlayed is selected, only the channels that are turned on are 
autoscaled.
Use the :VIEW or :BLANk root commands to turn channels on or off.
Query Syntax :AUToscale:CHANnels?
The :AUToscale:CHANnels? query returns the autoscale channels setting.
Return Format <value><NL>
<value> ::= {ALL | DISP}
See Also ??"Introduction to Root (:) Commands" on page 135
??":AUToscale" on page 137
??":AUToscale:AMODE" on page 139
??":VIEW" on page 165
??":BLANk" on page 142


<a id="autoscale-fdebug"></a>
### `:AUToscale:FDEBug`

Guide page: 141.

#### Guide page 141

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 141
 
:AUToscale:FDEBug
 (see page 786)
Command Syntax :AUToscale:FDEBug <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}}
The :AUToscale:FDEBug command turns fast debug auto scaling on or off.
The Fast Debug option changes the behavior of :AUToscale to let you make quick 
visual comparisons to determine whether the signal being probed is a DC voltage, 
ground, or an active AC signal.
Channel coupling is maintained for easy viewing of oscillating signals.
Query Syntax :AUToscale:FDEBug?
The :AUToscale:FDEBug? query returns the current autoscale fast debug setting.
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to Root (:) Commands" on page 135
??":AUToscale" on page 137


<a id="blank"></a>
### `:BLANk`

Guide page: 142.

#### Guide page 142

142 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:BLANk
 (see page 786)
Command Syntax :BLANk [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | WMEMory<r> | ABUS
| EXT}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1 to (# ref waveforms) in NR1 format
The :BLANk command turns off (stops displaying) the specified channel, math 
function, or serial decode bus. The :BLANk command with no parameter turns off 
all sources.
See Also ??"Introduction to Root (:) Commands" on page 135
??":DISPlay:CLEar" on page 233
??":CHANnel<n>:DISPlay" on page 207
??":FUNCtion:DISPlay" on page 292
??":WMEMory<r>:DISPlay" on page 692
??":STATus" on page 162
??":VIEW" on page 165
Example Code ??"Example Code" on page 165
NOTE To turn on (start displaying) a channel, etc., use the :VIEW command. The DISPlay commands, :CHANnel<n>:DISPlay, :FUNCtion:DISPlay, or :WMEMory<r>:DISPlay, are the preferred 
method to turn on/off a channel, etc.
NOTE MATH is an alias for FUNCtion.


<a id="digitize"></a>
### `:DIGitize`

Guide page: 143.

#### Guide page 143

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 143
 
:DIGitize
 (see page 786)
Command Syntax :DIGitize [<source>[,..,<source>]]
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | ABUS | EXT}
<n> ::= 1 to (# analog channels) in NR1 format
The <source> parameter may be repeated up to 5 times.
The :DIGitize command is a specialized RUN command. It causes the instrument 
to acquire waveforms according to the settings of the :ACQuire commands 
subsystem. When the acquisition is complete, the instrument is stopped.
If no argument is given, :DIGitize acquires the channels currently displayed. If no 
channels are displayed, all channels are acquired.
See Also ??"Introduction to Root (:) Commands" on page 135
??":RUN" on page 159
??":SINGle" on page 161
??":STOP" on page 163
??":TIMebase:MODE" on page 563
??Chapter 8, ??ACQuire Commands,??starting on page 177
??Chapter 28, ??WAVeform Commands,??starting on page 621
Example Code ' Capture an acquisition using :DIGitize.
' -----------------------------------------------------------------
myScope.WriteString ":DIGitize CHANnel1"
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795
NOTE The :DIGitize command is only executed when the :TIMebase:MODE is MAIN or WINDow.
NOTE To halt a :DIGitize in progress, use the device clear command.
NOTE MATH is an alias for FUNCtion.


<a id="mteenable"></a>
### `:MTEenable`

Guide page: 144.

#### Guide page 144

144 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:MTEenable (Mask Test Event Enable Register)
 (see page 786)
Command Syntax :MTEenable <mask>
<mask> ::= 16-bit integer
The :MTEenable command sets a mask in the Mask Test Event Enable register. Set 
any of the following bits to "1" to enable bit 9 in the Operation Status Condition 
Register and potentially cause an SRQ (Service Request interrupt to be generated.
Query Syntax :MTEenable?
The :MTEenable? query returns the current value contained in the Mask Test Event 
Enable register as an integer number.
Return Format <value><NL>
<value> ::= integer in NR1 format.
Table 45 Mask Test Event Enable Register (MTEenable)
Bit Name Description When Set (1 = High = True), Enables:
15-11 --- --- (Not used.)
10 Auto 
Mask
Auto Mask Created Auto mask creation completed.
9 --- --- (Not used.)
8 Started Mask Testing Started Mask testing started.
7-2 --- --- (Not used.)
1 Fail Mask Test Fail Mask test failed.
0 Complet
e
Mask Test Complete Mask test is complete.
To MTE bit in
Operation Status
Condition Register
OR
:MTEenable
:MTEenable?
Mask Test Event Enable (Mask) Register
1023456798101112131415
:MTERegister[:EVENt]?
Mask Test Event Event RegisterFail Com- plete Auto Mask Started

#### Guide page 145

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 145
 
See Also ??"Introduction to Root (:) Commands" on page 135
??":AER (Arm Event Register)" on page 136
??":CHANnel<n>:PROTection" on page 217
??":OPERegister[:EVENt] (Operation Status Event Register)" on page 152
??":OVLenable (Overload Event Enable Register)" on page 154
??":OVLRegister (Overload Event Register)" on page 156
??"*STB (Read Status Byte)" on page 127
??"*SRE (Service Request Enable)" on page 125


<a id="mteregister-event"></a>
### `:MTERegister[:EVENt]`

Guide page: 146.

#### Guide page 146

146 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:MTERegister[:EVENt] (Mask Test Event Event Register)
 (see page 786)
Query Syntax :MTERegister[:EVENt]?
The :MTERegister[:EVENt]? query returns the integer value contained in the Mask 
Test Event Event Register and clears the register.
Return Format <value><NL>
<value> ::= integer in NR1 format.
See Also ??"Introduction to Root (:) Commands" on page 135
??":CHANnel<n>:PROTection" on page 217
??":OPEE (Operation Status Enable Register)" on page 148
??":OPERegister:CONDition (Operation Status Condition Register)" on page 150
Table 46 Mask Test Event Event Register
Bit Name Description When Set (1 = High = True), Indicates:
15-11 --- --- (Not used.)
10 Auto 
Mask
Auto Mask Created Auto mask creation completed.
9 --- --- (Not used.)
8 Started Mask Testing Started Mask testing started.
7-2 --- --- (Not used.)
1 Fail Mask Test Fail The mask test failed.
0 Complet
e
Mask Test Complete The mask test is complete.
To MTE bit in
Operation Status
Condition Register
OR
:MTEenable
:MTEenable?
Mask Test Event Enable (Mask) Register
1023456798101112131415
:MTERegister[:EVENt]?
Mask Test Event Event RegisterFail Com- plete Auto Mask Started

#### Guide page 147

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 147
 
??":OVLenable (Overload Event Enable Register)" on page 154
??":OVLRegister (Overload Event Register)" on page 156
??"*STB (Read Status Byte)" on page 127
??"*SRE (Service Request Enable)" on page 125


<a id="opee"></a>
### `:OPEE`

Guide page: 148.

#### Guide page 148

148 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:OPEE (Operation Status Enable Register)
 (see page 786)
Command Syntax :OPEE <mask>
<mask> ::= 15-bit integer
The :OPEE command sets a mask in the Operation Status Enable register. Set any 
of the following bits to "1" to enable bit 7 in the Status Byte Register and 
potentially cause an SRQ (Service Request interrupt to be generated.
Table 47 Operation Status Enable Register (OPEE)
Bit Name Description When Set (1 = High = True), Enables:
14-12 --- --- (Not used.)
11 OVLR Overload Event when 50峏 input overload occurs.
10 --- --- (Not used.)
9 MTE Mask Test Event Event when mask test event occurs.
8-6 --- --- (Not used.)
5Wait 
Trig
Wait Trig Event when the trigger is armed.
4 --- --- (Not used.)
Wait
Trig Run
Arm
Reg AER?
Run bit set if oscilloscope not stopped 
:OPEReration:CONDition?
Operation Status Condition Register
:OPEE
:OPEE?
Operation Status Enable
(Mask) Register
From Overload
Event Registers
To OPER bit in
Statu s Byte
Register
OVLR
OR
10234567981011121314
Wait
Trig Run :OPERation[:EVENt]? Operation Status Event RegisterOVLR
11 5 3
From Mask Test
Event Registers
MTE
MTE
9

#### Guide page 149

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 149
 
Query Syntax :OPEE?
The :OPEE? query returns the current value contained in the Operation Status 
Enable register as an integer number.
Return Format <value><NL>
<value> ::= integer in NR1 format.
See Also ??"Introduction to Root (:) Commands" on page 135
??":AER (Arm Event Register)" on page 136
??":CHANnel<n>:PROTection" on page 217
??":OPERegister[:EVENt] (Operation Status Event Register)" on page 152
??":OVLenable (Overload Event Enable Register)" on page 154
??":OVLRegister (Overload Event Register)" on page 156
??"*STB (Read Status Byte)" on page 127
??"*SRE (Service Request Enable)" on page 125
3 Run Running Event when the oscilloscope is running (not 
stopped).
2-0 --- --- (Not used.)
Table 47 Operation Status Enable Register (OPEE) (continued)
Bit Name Description When Set (1 = High = True), Enables:


<a id="operegister-condition"></a>
### `:OPERegister:CONDition`

Guide page: 150.

#### Guide page 150

150 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:OPERegister:CONDition (Operation Status Condition Register)
 (see page 786)
Query Syntax :OPERegister:CONDition?
The :OPERegister:CONDition? query returns the integer value contained in the 
Operation Status Condition Register.
Return Format <value><NL>
Table 48 Operation Status Condition Register
Bit Name Description When Set (1 = High = True), Indicates:
14-12 --- --- (Not used.)
11 OVLR Overload A 50峏 input overload has occurred.
10 --- --- (Not used.)
9 MTE Mask Test Event A mask test event has occurred.
8-6 --- --- (Not used.)
5Wait 
Trig
Wait Trig The trigger is armed (set by the Trigger Armed 
Event Register (TER)).
4 --- --- (Not used.)
3 Run Running The oscilloscope is running (not stopped).
2-0 --- --- (Not used.)
Wait
Trig Run
Arm
Reg AER?
Run bit set if oscilloscope not stopped 
:OPEReration:CONDition?
Operation Status Condition Register
:OPEE
:OPEE?
Operation Status Enable
(Mask) Register
From Overload
Event Registers
To OPER bit in
Statu s Byte
Register
OVLR
OR
10234567981011121314
Wait
Trig Run :OPERation[:EVENt]? Operation Status Event RegisterOVLR
11 5 3
From Mask Test
Event Registers
MTE
MTE
9

#### Guide page 151

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 151
 
<value> ::= integer in NR1 format.
See Also ??"Introduction to Root (:) Commands" on page 135
??":CHANnel<n>:PROTection" on page 217
??":OPEE (Operation Status Enable Register)" on page 148
??":OPERegister[:EVENt] (Operation Status Event Register)" on page 152
??":OVLenable (Overload Event Enable Register)" on page 154
??":OVLRegister (Overload Event Register)" on page 156
??"*STB (Read Status Byte)" on page 127
??"*SRE (Service Request Enable)" on page 125
??":MTERegister[:EVENt] (Mask Test Event Event Register)" on page 146
??":MTEenable (Mask Test Event Enable Register)" on page 144


<a id="operegister-event"></a>
### `:OPERegister[:EVENt]`

Guide page: 152.

#### Guide page 152

152 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:OPERegister[:EVENt] (Operation Status Event Register)
 (see page 786)
Query Syntax :OPERegister[:EVENt]?
The :OPERegister[:EVENt]? query returns the integer value contained in the 
Operation Status Event Register.
Table 49 Operation Status Event Register
Bit Name Description When Set (1 = High = True), Indicates:
14-12 --- --- (Not used.)
11 OVLR Overload A 50峏 input overload has occurred.
10 --- --- (Not used.)
9 MTE Mask Test Event A mask test event has occurred.
8-6 --- --- (Not used.)
5Wait 
Trig
Wait Trig The trigger is armed (set by the Trigger Armed 
Event Register (TER)).
4 --- --- (Not used.)
3 Run Running The oscilloscope has gone from a stop state to a 
single or running state.
2-0 --- --- (Not used.)
Wait
Trig Run
Arm
Reg AER?
Run bit set if oscilloscope not stopped 
:OPEReration:CONDition?
Operation Status Condition Register
:OPEE
:OPEE?
Operation Status Enable
(Mask) Register
From Overload
Event Registers
To OPER bit in
Statu s Byte
Register
OVLR
OR
10234567981011121314
Wait
Trig Run :OPERation[:EVENt]? Operation Status Event RegisterOVLR
11 5 3
From Mask Test
Event Registers
MTE
MTE
9

#### Guide page 153

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 153
 
Return Format <value><NL>
<value> ::= integer in NR1 format.
See Also ??"Introduction to Root (:) Commands" on page 135
??":CHANnel<n>:PROTection" on page 217
??":OPEE (Operation Status Enable Register)" on page 148
??":OPERegister:CONDition (Operation Status Condition Register)" on page 150
??":OVLenable (Overload Event Enable Register)" on page 154
??":OVLRegister (Overload Event Register)" on page 156
??"*STB (Read Status Byte)" on page 127
??"*SRE (Service Request Enable)" on page 125
??":MTERegister[:EVENt] (Mask Test Event Event Register)" on page 146
??":MTEenable (Mask Test Event Enable Register)" on page 144


<a id="ovlenable"></a>
### `:OVLenable`

Guide page: 154.

#### Guide page 154

154 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:OVLenable (Overload Event Enable Register)
 (see page 786)
Command Syntax :OVLenable <enable_mask>
<enable_mask> ::= 16-bit integer
The overload enable mask is an integer representing an input as described in the 
following table.
The :OVLenable command sets the mask in the Overload Event Enable Register 
and enables the reporting of the Overload Event Register. If enabled, such an 
event will set bit 11 in the Operation Status Register.
Query Syntax :OVLenable?
The :OVLenable query returns the current enable mask value contained in the 
Overload Event Enable Register.
Table 50 Overload Event Enable Register (OVL)
Bit Description When Set (1 = High = True), Enables:
15-8 --- (Not used.)
7 Channel 2 Fault Event when fault occurs on Channel 2 input.
6 Channel 1 Fault Event when fault occurs on Channel 1 input.
5-2 --- (Not used.)
1 Channel 2 OVL Event when overload occurs on Channel 2 input.
0 Channel 1 OVL Event when overload occurs on Channel 1 input.
98101112131415
To OVLR bit in
Operati o n Status
Register
OR
10234567
:OVLR?
Overload Event Register
:OVL
:OVL?
Overload Event Enable
(Mask) Register
Chan2
OVL
Chan1
OVL
Chan2
Fault
Chan1
Fault

#### Guide page 155

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 155
 
Return Format <enable_mask><NL>
<enable_mask> ::= integer in NR1 format.
See Also ??"Introduction to Root (:) Commands" on page 135
??":CHANnel<n>:PROTection" on page 217
??":OPEE (Operation Status Enable Register)" on page 148
??":OPERegister:CONDition (Operation Status Condition Register)" on page 150
??":OPERegister[:EVENt] (Operation Status Event Register)" on page 152
??":OVLRegister (Overload Event Register)" on page 156
??"*STB (Read Status Byte)" on page 127
??"*SRE (Service Request Enable)" on page 125


<a id="ovlregister"></a>
### `:OVLRegister`

Guide page: 156.

#### Guide page 156

156 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:OVLRegister (Overload Event Register)
 (see page 786)
Query Syntax :OVLRegister?
The :OVLRegister query returns the overload protection value stored in the 
Overload Event Register (OVLR). A "1" indicates an overload has occurred.
Return Format <value><NL>
<value> ::= integer in NR1 format.
See Also ??"Introduction to Root (:) Commands" on page 135
??":CHANnel<n>:PROTection" on page 217
??":OPEE (Operation Status Enable Register)" on page 148
??":OVLenable (Overload Event Enable Register)" on page 154
??"*STB (Read Status Byte)" on page 127
Table 51 Overload Event Register (OVLR)
Bit Description When Set (1 = High = True), Indicates:
15-8 --- (Not used.)
7 Channel 2 Fault Fault has occurred on Channel 2 input.
6 Channel 1 Fault Fault has occurred on Channel 1 input.
5-2 --- (Not used.)
1 Channel 2 OVL Overload has occurred on Channel 2 input.
0 Channel 1 OVL Overload has occurred on Channel 1 input.
98101112131415
To OVLR bit in
Operati o n Status
Register
OR
10234567
:OVLR?
Overload Event Register
:OVL
:OVL?
Overload Event Enable
(Mask) Register
Chan2
OVL
Chan1
OVL
Chan2
Fault
Chan1
Fault

#### Guide page 157

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 157
 
??"*SRE (Service Request Enable)" on page 125


<a id="print"></a>
### `:PRINt`

Guide page: 158.

#### Guide page 158

158 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:PRINt
 (see page 786)
Command Syntax :PRINt [<options>]
<options> ::= [<print option>][,..,<print option>]
<print option> ::= {COLor | GRAYscale | PRINter0 | PRINter1 | BMP8bit
| BMP | PNG | NOFactors | FACTors}
The <print option> parameter may be repeated up to 5 times.
The PRINt command formats the output according to the currently selected 
format (device). If an option is not specified, the value selected in the Print Config 
menu is used.
See Also ??"Introduction to Root (:) Commands" on page 135
??"Introduction to :HARDcopy Commands" on page 312
??":HARDcopy:FACTors" on page 315
??":HARDcopy:GRAYscale" on page 716
??":DISPlay:DATA" on page 234


<a id="run"></a>
### `:RUN`

Guide page: 159.

#### Guide page 159

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 159
 
:RUN
 (see page 786)
Command Syntax :RUN
The :RUN command starts repetitive acquisitions. This is the same as pressing the 
Run key on the front panel.
See Also ??"Introduction to Root (:) Commands" on page 135
??":SINGle" on page 161
??":STOP" on page 163
Example Code ' RUN_STOP - (not executed in this example)
' - RUN starts the data acquisition for the active waveform display.
' - STOP stops the data acquisition and turns off AUTOSTORE.
' myScope.WriteString ":RUN" ' Start data acquisition.
' myScope.WriteString ":STOP" ' Stop the data acquisition.
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="serial"></a>
### `:SERial`

Guide page: 160.

#### Guide page 160

160 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:SERial
 (see page 786)
Query Syntax :SERial?
The :SERial? query returns the serial number of the instrument.
Return Format: Unquoted string<NL>
See Also ??"Introduction to Root (:) Commands" on page 135


<a id="single"></a>
### `:SINGle`

Guide page: 161.

#### Guide page 161

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 161
 
:SINGle
 (see page 786)
Command Syntax :SINGle
The :SINGle command causes the instrument to acquire a single trigger of data. 
This is the same as pressing the Single key on the front panel.
See Also ??"Introduction to Root (:) Commands" on page 135
??":RUN" on page 159
??":STOP" on page 163


<a id="status"></a>
### `:STATus`

Guide page: 162.

#### Guide page 162

162 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:STATus
 (see page 786)
Query Syntax :STATus? <source>
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | WMEMory<r> | ABUS
| EXT}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1 to (# ref waveforms) in NR1 format
The :STATus? query reports whether the channel, function, or serial decode bus 
specified by <source> is displayed.
Return Format <value><NL>
<value> ::= {1 | 0}
See Also ??"Introduction to Root (:) Commands" on page 135
??":BLANk" on page 142
??":CHANnel<n>:DISPlay" on page 207
??":FUNCtion:DISPlay" on page 292
??":WMEMory<r>:DISPlay" on page 692
??":VIEW" on page 165
NOTE MATH is an alias for FUNCtion.


<a id="stop"></a>
### `:STOP`

Guide page: 163.

#### Guide page 163

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 163
 
:STOP
 (see page 786)
Command Syntax :STOP
The :STOP command stops the acquisition. This is the same as pressing the Stop 
key on the front panel.
See Also ??"Introduction to Root (:) Commands" on page 135
??":RUN" on page 159
??":SINGle" on page 161
Example Code ??"Example Code" on page 159


<a id="ter"></a>
### `:TER`

Guide page: 164.

#### Guide page 164

164 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands
 
:TER (Trigger Event Register)
 (see page 786)
Query Syntax :TER?
The :TER? query reads the Trigger Event Register. After the Trigger Event Register 
is read, it is cleared. A one indicates a trigger has occurred. A zero indicates a 
trigger has not occurred.
The Trigger Event Register is summarized in the TRG bit of the Status Byte 
Register (STB). A Service Request (SRQ) can be generated when the TRG bit of the 
Status Byte transitions, and the TRG bit is set in the Service Request Enable 
register. The Trigger Event Register must be cleared each time you want a new 
service request to be generated.
Return Format <value><NL>
<value> ::= {1 | 0}; a 16-bit integer in NR1 format.
See Also ??"Introduction to Root (:) Commands" on page 135
??"*SRE (Service Request Enable)" on page 125
??"*STB (Read Status Byte)" on page 127


<a id="view"></a>
### `:VIEW`

Guide page: 165.

#### Guide page 165

Root (:) Commands 6
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 165
 
:VIEW
 (see page 786)
Command Syntax :VIEW <source>
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | WMEMory<r> | ABUS
| EXT}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1 to (# ref waveforms) in NR1 format
The :VIEW command turns on the specified channel, function, or serial decode 
bus.
See Also ??"Introduction to Root (:) Commands" on page 135
??":BLANk" on page 142
??":CHANnel<n>:DISPlay" on page 207
??":FUNCtion:DISPlay" on page 292
??":WMEMory<r>:DISPlay" on page 692
??":STATus" on page 162
Example Code ' VIEW_BLANK - (not executed in this example)
' - VIEW turns on (starts displaying) a channel.
' - BLANK turns off (stops displaying) a channel.
' myScope.WriteString ":BLANk CHANnel1" ' Turn channel 1 off.
' myScope.WriteString ":VIEW CHANnel1" ' Turn channel 1 on.
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795
NOTE MATH is an alias for FUNCtion.

#### Guide page 166

166 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
6 Root (:) Commands

#### Guide page 167

167
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
7 :ABUS Commands
Control all oscilloscope functions associated with a bus made up of analog 
channels. See "Introduction to :ABUS Commands" on page 168.
Table 52 :ABUS Commands Summary
Command Query Options and Query Returns
:ABUS:BIT<m> {{0 | 
OFF} | {1 | ON}} (see 
page 169)
:ABUS:BIT<m>? (see 
page 169)
{0 | 1}
<m> ::= 0-2; an integer in NR1 
format
:ABUS:BITS 
<channel_list>, {{0 | 
OFF} | {1 | ON}} (see 
page 170)
:ABUS:BITS? (see 
page 170)
<channel_list>, {0 | 1}
<channel_list> ::= (@<m>,<m>:<m> 
...) where "," is separator and 
":" is range
<m> ::= 0-2; an integer in NR1 
format
:ABUS:CLEar (see 
page 172)
n/a n/a
:ABUS:DISPlay {{0 | 
OFF} | {1 | ON}} (see 
page 173)
:ABUS:DISPlay? (see 
page 173)
{0 | 1}
:ABUS:LABel <string> 
(see page 174)
:ABUS:LABel? (see 
page 174)
<string> ::= quoted ASCII string 
up to 10 characters
:ABUS:MASK <mask> 
(see page 175)
:ABUS:MASK? (see 
page 175)
<mask> ::= 32-bit integer in 
decimal, <nondecimal>, or 
<string>
<nondecimal> ::= #Hnn...n where n 
::= {0,..,9 | A,..,F} for 
hexadecimal
<nondecimal> ::= #Bnn...n where n 
::= {0 | 1} for binary
<string> ::= "0xnn...n" where n 
::= {0,..,9 | A,..,F} for 
hexadecimal

#### Guide page 168

168 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
7 :ABUS Commands
 
Introduction to
:ABUS Commands
The ABUS subsystem commands control the viewing, labeling, and analog channel 
bus makeup.
Reporting the Setup
Use :ABUS? to query setup information for the ABUS subsystem.
Return Format
The following is a sample response from the :ABUS? query. In this case, the query 
was issued following a *RST command.
:ABUS:DISP 0;LAB "ABUS1";MASK +0


<a id="abus-bit-m"></a>
### `:ABUS:BIT<m>`

Guide page: 169.

#### Guide page 169

:ABUS Commands 7
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 169
 
:ABUS:BIT<m>
 (see page 786)
Command Syntax :ABUS:BIT<m> <display>
<display> ::= {{1 | ON} | {0 | OFF}}
<m> ::= An integer, 0,..,2, is attached as a suffix to BIT
and defines the analog channel that is affected by the command.
The :ABUS:BIT<m> command includes or excludes the selected bit as part of the 
definition for the selected bus. If the parameter is a 1 (ON), the bit is included in 
the definition. If the parameter is a 0 (OFF), the bit is excluded from the definition.
Query Syntax :ABUS:BIT<m>?
The :ABUS:BIT<m>? query returns the value indicating whether the specified bit is 
included or excluded from the specified bus definition.
Return Format <display><NL>
<display> ::= {0 | 1}
See Also ??"Introduction to :ABUS Commands" on page 168
??":ABUS:BITS" on page 170
??":ABUS:CLEar" on page 172
??":ABUS:DISPlay" on page 173
??":ABUS:LABel" on page 174
??":ABUS:MASK" on page 175
Example Code ' Include analog channel 2 in the bus:
myScope.WriteString ":ABUS:BIT1 ON"
Bit Channel
0channel 1
1channel 2
2Ext Trig input


<a id="abus-bits"></a>
### `:ABUS:BITS`

Guide page: 170.

#### Guide page 170

170 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
7 :ABUS Commands
 
:ABUS:BITS
 (see page 786)
Command Syntax :ABUS:BITS <channel_list>, <display>
<channel_list> ::= (@<m>,<m>:<m>, ...) where commas separate bits and
colons define bit ranges.
<m> ::= An integer, 0,..,2, defines an analog channel affected by the
command.
<display> ::= {{1 | ON} | {0 | OFF}}
The :ABUS:BITS command includes or excludes the selected bits in the channel 
list in the definition of the analog bus. If the parameter is a 1 (ON), then the bits in 
the channel list are included as part of the analog bus definition. If the parameter 
is a 0 (OFF), then the bits in the channel list are excluded from the definition of the 
analog bus.
The threshold voltage level for each channel is set using the trigger-level 
commands of the source. For analog channels, the trigger-level command to use 
depends on the current Trigger Mode. For the External Trigger channel, use 
:EXTernal:LEVel command.
Query Syntax :ABUS:BITS?
The :ABUS:BITS? query returns the definition for the specified bus.
Return Format <channel_list>, <display><NL>
<channel_list> ::= (@<m>,<m>:<m>, ...) where commas separate bits and
colons define bit ranges.
<display> ::= {0 | 1}
See Also ??"Introduction to :ABUS Commands" on page 168
??":ABUS:BIT<m>" on page 169
??":ABUS:CLEar" on page 172
??":ABUS:DISPlay" on page 173
??":ABUS:LABel" on page 174
??":ABUS:MASK" on page 175
Bit Channel
0channel 1
1channel 2
2Ext Trig input

#### Guide page 171

:ABUS Commands 7
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 171
 
Example Code ' Include analog channels 1, Ext Trig input in the bus:
myScope.WriteString ":ABUS:BITS (@0,2), ON"
' Include all analog channels in the bus:
myScope.WriteString ":ABUS:BITS (@0:2), ON"


<a id="abus-clear"></a>
### `:ABUS:CLEar`

Guide page: 172.

#### Guide page 172

172 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
7 :ABUS Commands
 
:ABUS:CLEar
 (see page 786)
Command Syntax :ABUS:CLEar
The :ABUS:CLEar command excludes all of the analog channels from the selected 
bus definition.
See Also ??"Introduction to :ABUS Commands" on page 168
??":ABUS:BIT<m>" on page 169
??":ABUS:BITS" on page 170
??":ABUS:DISPlay" on page 173
??":ABUS:LABel" on page 174
??":ABUS:MASK" on page 175


<a id="abus-display"></a>
### `:ABUS:DISPlay`

Guide page: 173.

#### Guide page 173

:ABUS Commands 7
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 173
 
:ABUS:DISPlay
 (see page 786)
Command Syntax :ABUS:DISPlay <value>
<value> ::= {{1 | ON} | {0 | OFF}}
The :ABUS:DISPlay command enables or disables the view of the selected bus.
Query Syntax :ABUS:DISPlay?
The :ABUS:DISPlay? query returns the display value of the selected bus.
Return Format <value><NL>
<value> ::= {0 | 1}
See Also ??"Introduction to :ABUS Commands" on page 168
??":ABUS:BIT<m>" on page 169
??":ABUS:BITS" on page 170
??":ABUS:CLEar" on page 172
??":ABUS:LABel" on page 174
??":ABUS:MASK" on page 175


<a id="abus-label"></a>
### `:ABUS:LABel`

Guide page: 174.

#### Guide page 174

174 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
7 :ABUS Commands
 
:ABUS:LABel
 (see page 786)
Command Syntax :ABUS:LABel <quoted_string>
<quoted_string> ::= any series of 10 or less characters as a
quoted ASCII string.
The :ABUS:LABel command sets the bus label to the quoted string. Setting a label 
for a bus will also result in the name being added to the label list.
Query Syntax :ABUS:LABel?
The :ABUS:LABel? query returns the name of the specified bus.
Return Format <quoted_string><NL>
<quoted_string> ::= any series of 10 or less characters as a
quoted ASCII string.
See Also ??"Introduction to :ABUS Commands" on page 168
??":ABUS:BIT<m>" on page 169
??":ABUS:BITS" on page 170
??":ABUS:CLEar" on page 172
??":ABUS:DISPlay" on page 173
??":ABUS:MASK" on page 175
??":CHANnel:LABel" on page 704
??":DISPlay:LABList" on page 237
Example Code ' Set the analog channel bus label to "DATA":
myScope.WriteString ":ABUS:LABel 'Data'"
NOTE Label strings are 10 characters or less, and may contain any commonly used ASCII characters. Labels with more than 10 characters are truncated to 10 characters.


<a id="abus-mask"></a>
### `:ABUS:MASK`

Guide page: 175.

#### Guide page 175

:ABUS Commands 7
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 175
 
:ABUS:MASK
 (see page 786)
Command Syntax :ABUS:MASK <mask>
<mask> ::= 32-bit integer in decimal, <nondecimal>, or <string>
<nondecimal> ::= #Hnn...n where n ::= {0,..,9 | A,..,F} for hexadecimal
<nondecimal> ::= #Bnn...n where n ::= {0 | 1} for binary
<string> ::= "0xnn...n" where n ::= {0,..,9 | A,..,F} for hexadecimal
The :ABUS:MASK command defines the bits included and excluded in the selected 
bus according to the mask. Set a mask bit to a "1" to include that bit in the 
selected bus, and set a mask bit to a "0" to exclude it.
Query Syntax :ABUS:MASK?
The :ABUS:MASK? query returns the mask value for the specified bus.
Return Format <mask><NL> in decimal format
See Also ??"Introduction to :ABUS Commands" on page 168
??":ABUS:BIT<m>" on page 169
??":ABUS:BITS" on page 170
??":ABUS:CLEar" on page 172
??":ABUS:DISPlay" on page 173
??":ABUS:LABel" on page 174

#### Guide page 176

176 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
7 :ABUS Commands

#### Guide page 177

177
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
8 :ACQuire Commands
Set the parameters for acquiring and storing data. See "Introduction to :ACQuire 
Commands" on page 177.
Introduction to
:ACQuire
Commands
The ACQuire subsystem controls the way in which waveforms are acquired. These 
acquisition types are available: normal, averaging, peak detect, and high 
resolution.
Normal
Table 53 :ACQuire Commands Summary
Command Query Options and Query Returns
:ACQuire:COMPlete 
<complete> (see 
page 179)
:ACQuire:COMPlete? 
(see page 179)
<complete> ::= 100; an integer in 
NR1 format
:ACQuire:COUNt 
<count> (see page 180)
:ACQuire:COUNt? (see 
page 180)
<count> ::= an integer from 2 to 
65536 in NR1 format
:ACQuire:MODE <mode> 
(see page 181)
:ACQuire:MODE? (see 
page 181)
<mode> ::= {RTIMe | SEGMented}
n/a :ACQuire:POINts? (see 
page 182)
<# points> ::= an integer in NR1 
format
:ACQuire:SEGMented:AN
ALyze (see page 183)
n/a n/a (with SGM license)
:ACQuire:SEGMented:CO
UNt <count> (see 
page 184)
:ACQuire:SEGMented:CO
UNt? (see page 184)
<count> ::= an integer from 2 to 
50 in NR1 format (with SGM 
license)
:ACQuire:SEGMented:IN
Dex <index> (see 
page 185)
:ACQuire:SEGMented:IN
Dex? (see page 185)
<index> ::= an integer from 1 to 
50 in NR1 format (with SGM 
license)
n/a :ACQuire:SRATe? (see 
page 188)
<sample_rate> ::= sample rate 
(samples/s) in NR3 format
:ACQuire:TYPE <type> 
(see page 189)
:ACQuire:TYPE? (see 
page 189)
<type> ::= {NORMal | AVERage | 
HRESolution | PEAK}

#### Guide page 178

178 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
8 :ACQuire Commands
 
The :ACQuire:TYPE NORMal command sets the oscilloscope in the normal 
acquisition mode. For the majority of user models and signals, NORMal mode 
yields the best oscilloscope picture of the waveform.
Averaging
The :ACQuire:TYPE AVERage command sets the oscilloscope in the averaging 
mode. You can set the count by sending the :ACQuire:COUNt command followed 
by the number of averages. In this mode, the value for averages is an integer from 
2 to 65536. The COUNt value determines the number of averages that must be 
acquired.
High-Resolution
The :ACQuire:TYPE HRESolution command sets the oscilloscope in the 
high-resolution mode (also known as smoothing). This mode is used to reduce 
noise at slower sweep speeds where the digitizer samples faster than needed to fill 
memory for the displayed time range. Instead of decimating samples, they are 
averaged together to provide the value for one display point. The slower the sweep 
speed, the greater the number of samples that are averaged together for each 
display point.
Peak Detect
The :ACQuire:TYPE PEAK command sets the oscilloscope in the peak detect mode. 
In this mode, :ACQuire:COUNt has no meaning.
Reporting the Setup
Use :ACQuire? to query setup information for the ACQuire subsystem.
Return Format
The following is a sample response from the :ACQuire? query. In this case, the 
query was issued following a *RST command.
:ACQ:MODE RTIM;TYPE NORM;COMP 100;COUNT 8;SEGM:COUN 2


<a id="acquire-complete"></a>
### `:ACQuire:COMPlete`

Guide page: 179.

#### Guide page 179

:ACQuire Commands 8
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 179
 
:ACQuire:COMPlete
 (see page 786)
Command Syntax :ACQuire:COMPlete <complete>
<complete> ::= 100; an integer in NR1 format
The :ACQuire:COMPlete command affects the operation of the :DIGitize command. 
It specifies the minimum completion criteria for an acquisition. The parameter 
determines the percentage of the time buckets that must be "full" before an 
acquisition is considered complete. If :ACQuire:TYPE is NORMal, it needs only one 
sample per time bucket for that time bucket to be considered full.
The only legal value for the :COMPlete command is 100. All time buckets must 
contain data for the acquisition to be considered complete.
Query Syntax :ACQuire:COMPlete?
The :ACQuire:COMPlete? query returns the completion criteria (100) for the 
currently selected mode.
Return Format <completion_criteria><NL>
<completion_criteria> ::= 100; an integer in NR1 format
See Also ??"Introduction to :ACQuire Commands" on page 177
??":ACQuire:TYPE" on page 189
??":DIGitize" on page 143
??":WAVeform:POINts" on page 633
Example Code ' AQUIRE_COMPLETE - Specifies the minimum completion criteria for
' an acquisition. The parameter determines the percentage of time
' buckets needed to be "full" before an acquisition is considered
' to be complete.
myScope.WriteString ":ACQuire:COMPlete 100"
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="acquire-count"></a>
### `:ACQuire:COUNt`

Guide page: 180.

#### Guide page 180

180 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
8 :ACQuire Commands
 
:ACQuire:COUNt
 (see page 786)
Command Syntax :ACQuire:COUNt <count>
<count> ::= integer in NR1 format
In averaging mode, the :ACQuire:COUNt command specifies the number of values 
to be averaged for each time bucket before the acquisition is considered to be 
complete for that time bucket. When :ACQuire:TYPE is set to AVERage, the count 
can be set to any value from 2 to 65536.
Query Syntax :ACQuire:COUNT?
The :ACQuire:COUNT? query returns the currently selected count value for 
averaging mode.
Return Format <count_argument><NL>
<count_argument> ::= an integer from 2 to 65536 in NR1 format
See Also ??"Introduction to :ACQuire Commands" on page 177
??":ACQuire:TYPE" on page 189
??":DIGitize" on page 143
??":WAVeform:COUNt" on page 629
NOTE The :ACQuire:COUNt 1 command has been deprecated. The AVERage acquisition type with a count of 1 is functionally equivalent to the HRESolution acquisition type; however, you should 
select the high-resolution acquisition mode with the :ACQuire:TYPE HRESolution command 
instead.


<a id="acquire-mode"></a>
### `:ACQuire:MODE`

Guide page: 181.

#### Guide page 181

:ACQuire Commands 8
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 181
 
:ACQuire:MODE
 (see page 786)
Command Syntax :ACQuire:MODE <mode>
<mode> ::= {RTIMe | SEGMented}
The :ACQuire:MODE command sets the acquisition mode of the oscilloscope.
??The :ACQuire:MODE RTIMe command sets the oscilloscope in real time mode.
??The :ACQuire:MODE SEGMented command sets the oscilloscope in segmented 
memory mode.
Segmented memory is available on the DSOX1000-Series oscilloscope models.
Query Syntax :ACQuire:MODE?
The :ACQuire:MODE? query returns the acquisition mode of the oscilloscope.
Return Format <mode_argument><NL>
<mode_argument> ::= {RTIM | SEGM}
See Also ??"Introduction to :ACQuire Commands" on page 177
??":ACQuire:TYPE" on page 189
NOTE The obsolete command ACQuire:TYPE:REALtime is functionally equivalent to sending ACQuire:MODE RTIMe; TYPE NORMal.


<a id="acquire-points"></a>
### `:ACQuire:POINts`

Guide page: 182.

#### Guide page 182

182 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
8 :ACQuire Commands
 
:ACQuire:POINts
 (see page 786)
Query Syntax :ACQuire:POINts?
The :ACQuire:POINts? query returns the number of data points that the hardware 
will acquire from the input signal. The number of points acquired is not directly 
controllable. To set the number of points to be transferred from the oscilloscope, 
use the command :WAVeform:POINts. The :WAVeform:POINts? query will return 
the number of points available to be transferred from the oscilloscope.
Return Format <points_argument><NL>
<points_argument> ::= an integer in NR1 format
See Also ??"Introduction to :ACQuire Commands" on page 177
??":DIGitize" on page 143
??":WAVeform:POINts" on page 633


<a id="acquire-segmented-analyze"></a>
### `:ACQuire:SEGMented:ANALyze`

Guide page: 183.

#### Guide page 183

:ACQuire Commands 8
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 183
 
:ACQuire:SEGMented:ANALyze
 (see page 786)
Command Syntax :ACQuire:SEGMented:ANALyze
This command calculates measurement statistics and/or infinite persistence over 
all segments that have been acquired. It corresponds to the front panel Analyze 
Segments softkey which appears in the Segmented Memory menu.
In order to use this command, the oscilloscope must be stopped and in segmented 
acquisition mode, with either quick measurements or infinite persistence on.
See Also ??":ACQuire:MODE" on page 181
??":ACQuire:SEGMented:COUNt" on page 184
??"Introduction to :ACQuire Commands" on page 177
NOTE Segmented memory is available on the DSOX1000-Series oscilloscope models that have the SGM license.


<a id="acquire-segmented-count"></a>
### `:ACQuire:SEGMented:COUNt`

Guide page: 184.

#### Guide page 184

184 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
8 :ACQuire Commands
 
:ACQuire:SEGMented:COUNt
 (see page 786)
Command Syntax :ACQuire:SEGMented:COUNt <count>
<count> ::= an integer from 2 to 50 (w/100K memory) in NR1 format
The :ACQuire:SEGMented:COUNt command sets the number of memory segments 
to acquire.
The segmented memory acquisition mode is enabled with the :ACQuire:MODE 
command, and data is acquired using the :DIGitize, :SINGle, or :RUN commands. 
The number of memory segments in the current acquisition is returned by the 
:WAVeform:SEGMented:COUNt? query.
The maximum number of segments may be limited by the memory depth of your 
oscilloscope. For example, an oscilloscope with 100K memory allows a maximum 
of 50 segments.
Query Syntax :ACQuire:SEGMented:COUNt?
The :ACQuire:SEGMented:COUNt? query returns the current count setting.
Return Format <count><NL>
<count> ::= an integer from 2 to 50 (w/100K memory) in NR1 format
See Also ??":ACQuire:MODE" on page 181
??":DIGitize" on page 143
??":SINGle" on page 161
??":RUN" on page 159
??":WAVeform:SEGMented:COUNt" on page 640
??":ACQuire:SEGMented:ANALyze" on page 183
??"Introduction to :ACQuire Commands" on page 177
Example Code ??"Example Code" on page 185
NOTE Segmented memory is available on the DSOX1000-Series oscilloscope models that have the SGM license.


<a id="acquire-segmented-index"></a>
### `:ACQuire:SEGMented:INDex`

Guide page: 185.

#### Guide page 185

:ACQuire Commands 8
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 185
 
:ACQuire:SEGMented:INDex
 (see page 786)
Command Syntax :ACQuire:SEGMented:INDex <index>
<index> ::= an integer from 1 to 50 (w/100K memory) in NR1 format
The :ACQuire:SEGMented:INDex command sets the index into the memory 
segments that have been acquired.
The segmented memory acquisition mode is enabled with the :ACQuire:MODE 
command. The number of segments to acquire is set using the 
:ACQuire:SEGMented:COUNt command, and data is acquired using the :DIGitize, 
:SINGle, or :RUN commands. The number of memory segments that have been 
acquired is returned by the :WAVeform:SEGMented:COUNt? query. The time tag of 
the currently indexed memory segment is returned by the 
:WAVeform:SEGMented:TTAG? query.
The maximum number of segments may be limited by the memory depth of your 
oscilloscope. For example, an oscilloscope with 100K memory allows a maximum 
of 50 segments.
Query Syntax :ACQuire:SEGMented:INDex?
The :ACQuire:SEGMented:INDex? query returns the current segmented memory 
index setting.
Return Format <index><NL>
<index> ::= an integer from 1 to 50 (w/100K memory) in NR1 format
See Also ??":ACQuire:MODE" on page 181
??":ACQuire:SEGMented:COUNt" on page 184
??":DIGitize" on page 143
??":SINGle" on page 161
??":RUN" on page 159
??":WAVeform:SEGMented:COUNt" on page 640
??":WAVeform:SEGMented:TTAG" on page 641
??":ACQuire:SEGMented:ANALyze" on page 183
??"Introduction to :ACQuire Commands" on page 177
Example Code ' Segmented memory commands example.
' -------------------------------------------------------------------
NOTE Segmented memory is available on the DSOX1000-Series oscilloscope models that have the SGM license.

#### Guide page 186

186 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
8 :ACQuire Commands
 
Option Explicit
Public myMgr As VisaComLib.ResourceManager
Public myScope As VisaComLib.FormattedIO488
Public varQueryResult As Variant
Public strQueryResult As String
Private Declare Sub Sleep Lib "kernel32" (ByVal dwMilliseconds As Long)
Sub Main()
On Error GoTo VisaComError
' Create the VISA COM I/O resource.
Set myMgr = New VisaComLib.ResourceManager
Set myScope = New VisaComLib.FormattedIO488
Set myScope.IO = _
myMgr.Open("USB0::0x0957::0x17A6::US50210029::0::INSTR")
myScope.IO.Clear ' Clear the interface.
' Turn on segmented memory acquisition mode.
myScope.WriteString ":ACQuire:MODE SEGMented"
myScope.WriteString ":ACQuire:MODE?"
strQueryResult = myScope.ReadString
Debug.Print "Acquisition mode: " + strQueryResult
' Set the number of segments to 25.
myScope.WriteString ":ACQuire:SEGMented:COUNt 25"
myScope.WriteString ":ACQuire:SEGMented:COUNt?"
strQueryResult = myScope.ReadString
Debug.Print "Acquisition memory segments: " + strQueryResult
' If data will be acquired within the IO timeout:
'myScope.IO.Timeout = 10000
'myScope.WriteString ":DIGitize"
'Debug.Print ":DIGitize blocks until all segments acquired."
'myScope.WriteString ":WAVeform:SEGMented:COUNt?"
'varQueryResult = myScope.ReadNumber
' Or, to poll until the desired number of segments acquired:
myScope.WriteString ":SINGle"
Debug.Print ":SINGle does not block until all segments acquired."
Do
Sleep 100 ' Small wait to prevent excessive queries.
myScope.WriteString ":WAVeform:SEGMented:COUNt?"
varQueryResult = myScope.ReadNumber
Loop Until varQueryResult = 25
Debug.Print "Number of segments in acquired data: " _
+ FormatNumber(varQueryResult)
Dim lngSegments As Long
lngSegments = varQueryResult
' For each segment:
Dim dblTimeTag As Double

#### Guide page 187

:ACQuire Commands 8
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 187
 
Dim lngI As Long
For lngI = lngSegments To 1 Step -1
' Set the segmented memory index.
myScope.WriteString ":ACQuire:SEGMented:INDex " + CStr(lngI)
myScope.WriteString ":ACQuire:SEGMented:INDex?"
strQueryResult = myScope.ReadString
Debug.Print "Acquisition memory segment index: " + strQueryResult
' Display the segment time tag.
myScope.WriteString ":WAVeform:SEGMented:TTAG?"
dblTimeTag = myScope.ReadNumber
Debug.Print "Segment " + CStr(lngI) + " time tag: " _
+ FormatNumber(dblTimeTag, 12)
Next lngI
Exit Sub
VisaComError:
MsgBox "VISA COM Error:" + vbCrLf + Err.Description
End Sub


<a id="acquire-srate"></a>
### `:ACQuire:SRATe`

Guide page: 188.

#### Guide page 188

188 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
8 :ACQuire Commands
 
:ACQuire:SRATe
 (see page 786)
Query Syntax :ACQuire:SRATe?
The :ACQuire:SRATe? query returns the current oscilloscope acquisition sample 
rate. The sample rate is not directly controllable.
Return Format <sample_rate><NL>
<sample_rate> ::= sample rate in NR3 format
See Also ??"Introduction to :ACQuire Commands" on page 177
??":ACQuire:POINts" on page 182


<a id="acquire-type"></a>
### `:ACQuire:TYPE`

Guide page: 189.

#### Guide page 189

:ACQuire Commands 8
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 189
 
:ACQuire:TYPE
 (see page 786)
Command Syntax :ACQuire:TYPE <type>
<type> ::= {NORMal | AVERage | HRESolution | PEAK}
The :ACQuire:TYPE command selects the type of data acquisition that is to take 
place. The acquisition types are:
??NORMal ??sets the oscilloscope in the normal mode.
??AVERage ??sets the oscilloscope in the averaging mode. You can set the count 
by sending the :ACQuire:COUNt command followed by the number of averages. 
In this mode, the value for averages is an integer from 1 to 65536. The COUNt 
value determines the number of averages that must be acquired.
The AVERage type is not available when in segmented memory mode 
(:ACQuire:MODE SEGMented).
??HRESolution ??sets the oscilloscope in the high-resolution mode (also known 
as smoothing). This mode is used to reduce noise at slower sweep speeds 
where the digitizer samples faster than needed to fill memory for the displayed 
time range.
For example, if the digitizer samples at 200 MSa/s, but the effective sample 
rate is 1 MSa/s (because of a slower sweep speed), only 1 out of every 200 
samples needs to be stored. Instead of storing one sample (and throwing others 
away), the 200 samples are averaged together to provide the value for one 
display point. The slower the sweep speed, the greater the number of samples 
that are averaged together for each display point.
??PEAK ??sets the oscilloscope in the peak detect mode. In this mode, 
:ACQuire:COUNt has no meaning.
The AVERage and HRESolution types can give you extra bits of vertical resolution. 
See the User's Guide for an explanation. When getting waveform data acquired 
using the AVERage and HRESolution types, be sure to use the WORD or ASCii 
waveform data formats to get the extra bits of vertical resolution.
Query Syntax :ACQuire:TYPE?
The :ACQuire:TYPE? query returns the current acquisition type.
Return Format <acq_type><NL>
<acq_type> ::= {NORM | AVER | HRES | PEAK}
NOTE The obsolete command ACQuire:TYPE:REALtime is functionally equivalent to sending ACQuire:MODE RTIME; TYPE NORMal.

#### Guide page 190

190 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
8 :ACQuire Commands
 
See Also ??"Introduction to :ACQuire Commands" on page 177
??":ACQuire:COUNt" on page 180
??":ACQuire:MODE" on page 181
??":DIGitize" on page 143
??":WAVeform:FORMat" on page 632
??":WAVeform:TYPE" on page 647
??":WAVeform:PREamble" on page 637
Example Code ' AQUIRE_TYPE - Sets the acquisition mode, which can be NORMAL,
' PEAK, or AVERAGE.
myScope.WriteString ":ACQuire:TYPE NORMal"
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795

#### Guide page 191

191
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
9 :CALibrate Commands
Utility commands for viewing calibration status and for starting the user 
calibration procedure. See "Introduction to :CALibrate Commands" on page 192.
Table 54 :CALibrate Commands Summary
Command Query Options and Query Returns
n/a :CALibrate:DATE? (see 
page 193)
<return value> ::= 
<year>,<month>,<day>; all in NR1 
format
:CALibrate:LABel 
<string> (see 
page 194)
:CALibrate:LABel? 
(see page 194)
<string> ::= quoted ASCII string 
up to 32 characters
:CALibrate:OUTPut 
<signal> (see 
page 195)
:CALibrate:OUTPut? 
(see page 195)
<signal> ::= {TRIGgers | MASK | 
WAVEgen}
n/a :CALibrate:PROTected? 
(see page 196)
{"PROTected" | "UNPRotected"}
:CALibrate:STARt (see 
page 197)
n/a n/a
n/a :CALibrate:STATus? 
(see page 198)
<return value> ::= 
<status_code>,<status_string>
<status_code> ::= an integer 
status code
<status_string> ::= an ASCII 
status string
n/a :CALibrate:TEMPeratur
e? (see page 199)
<return value> ::= degrees C 
delta since last cal in NR3 
format
n/a :CALibrate:TIME? (see 
page 200)
<return value> ::= 
<hours>,<minutes>,<seconds>; all 
in NR1 format

#### Guide page 192

192 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
9 :CALibrate Commands
 
Introduction to
:CALibrate
Commands
The CALibrate subsystem provides utility commands for:
??Determining the state of the calibration factor protection switch 
(CAL PROTECT).
??Saving and querying the calibration label string.
??Reporting the calibration time and date.
??Reporting changes in the temperature since the last calibration.
??Starting the user calibration procedure.


<a id="calibrate-date"></a>
### `:CALibrate:DATE`

Guide page: 193.

#### Guide page 193

:CALibrate Commands 9
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 193
 
:CALibrate:DATE
 (see page 786)
Query Syntax :CALibrate:DATE?
The :CALibrate:DATE? query returns the date of the last calibration.
Return Format <date><NL>
<date> ::= year,month,day in NR1 format<NL>
See Also ??"Introduction to :CALibrate Commands" on page 192


<a id="calibrate-label"></a>
### `:CALibrate:LABel`

Guide page: 194.

#### Guide page 194

194 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
9 :CALibrate Commands
 
:CALibrate:LABel
 (see page 786)
Command Syntax :CALibrate:LABel <string>
<string> ::= quoted ASCII string of up to 32 characters in length,
not including the quotes
The CALibrate:LABel command saves a string that is up to 32 characters in length 
into the instrument's non-volatile memory. The string may be used to record 
calibration dates or other information as needed.
Query Syntax :CALibrate:LABel?
The :CALibrate:LABel? query returns the contents of the calibration label string.
Return Format <string><NL>
<string>::= unquoted ASCII string of up to 32 characters in length
See Also ??"Introduction to :CALibrate Commands" on page 192


<a id="calibrate-output"></a>
### `:CALibrate:OUTPut`

Guide page: 195.

#### Guide page 195

:CALibrate Commands 9
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 195
 
:CALibrate:OUTPut
 (see page 786)
Command Syntax :CALibrate:OUTPut <signal>
<signal> ::= {TRIGgers | MASK | OFF}
For oscilloscopes that have a built-in waveform generator (G-suffix models), the 
:CALibrate:OUTPut command sets the signal that is available on the Gen Out BNC:
??TRIGgers ??pulse when a trigger event occurs.
??MASK ??signal from mask test indicating a failure.
??OFF ??either no signal or the waveform generator output signal when 
:WGEN:OUTPut is ON.
Query Syntax :CALibrate:OUTPut?
The :CALibrate:OUTPut query returns the Gen Out BNC signal selection.
Return Format <signal><NL>
<signal> ::= {TRIG | MASK | OFF}
See Also ??"Introduction to :CALibrate Commands" on page 192
??":WGEN:OUTPut" on page 679


<a id="calibrate-protected"></a>
### `:CALibrate:PROTected`

Guide page: 196.

#### Guide page 196

196 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
9 :CALibrate Commands
 
:CALibrate:PROTected
 (see page 786)
Query Syntax :CALibrate:PROTected?
The :CALibrate:PROTected? query returns the rear-panel calibration protect (CAL 
PROTECT) button state. The value "PROTected" indicates calibration is disabled, 
and "UNPRotected" indicates calibration is enabled.
Return Format <switch><NL>
<switch> ::= {"PROTected" | "UNPRotected"}
See Also ??"Introduction to :CALibrate Commands" on page 192


<a id="calibrate-start"></a>
### `:CALibrate:STARt`

Guide page: 197.

#### Guide page 197

:CALibrate Commands 9
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 197
 
:CALibrate:STARt
 (see page 786)
Command Syntax :CALibrate:STARt
The CALibrate:STARt command starts the user calibration procedure.
See Also ??"Introduction to :CALibrate Commands" on page 192
??":CALibrate:PROTected" on page 196
NOTE Before starting the user calibration procedure, you must set the rear panel CALIBRATION switch to UNPROTECTED, and you must connect BNC cables from the TRIG OUT connector to 
the analog channel inputs. See the User's Guide for details.


<a id="calibrate-status"></a>
### `:CALibrate:STATus`

Guide page: 198.

#### Guide page 198

198 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
9 :CALibrate Commands
 
:CALibrate:STATus
 (see page 786)
Query Syntax :CALibrate:STATus?
The :CALibrate:STATus? query returns the summary results of the last user 
calibration procedure.
Return Format <return value><NL>
<return value> ::= <status_code>,<status_string>
<status_code> ::= an integer status code
<status_string> ::= an ASCII status string
See Also ??"Introduction to :CALibrate Commands" on page 192


<a id="calibrate-temperature"></a>
### `:CALibrate:TEMPerature`

Guide page: 199.

#### Guide page 199

:CALibrate Commands 9
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 199
 
:CALibrate:TEMPerature
 (see page 786)
Query Syntax :CALibrate:TEMPerature?
The :CALibrate:TEMPerature? query returns the change in temperature since the 
last user calibration procedure.
Return Format <return value><NL>
<return value> ::= degrees C delta since last cal in NR3 format
See Also ??"Introduction to :CALibrate Commands" on page 192


<a id="calibrate-time"></a>
### `:CALibrate:TIME`

Guide page: 200.

#### Guide page 200

200 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
9 :CALibrate Commands
 
:CALibrate:TIME
 (see page 786)
Query Syntax :CALibrate:TIME?
The :CALibrate:TIME? query returns the time of the last calibration.
Return Format <date><NL>
<date> ::= hour,minutes,seconds in NR1 format
See Also ??"Introduction to :CALibrate Commands" on page 192

#### Guide page 201

201
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
10 :CHANnel<n> Commands
Control all oscilloscope functions associated with individual analog channels or 
groups of channels. See "Introduction to :CHANnel<n> Commands" on page 203.
Table 55 :CHANnel<n> Commands Summary
Command Query Options and Query Returns
:CHANnel<n>:BANDwidth 
<limit> (see page 204)
:CHANnel<n>:BANDwidth
? [MAXimum] (see 
page 204)
<limit> ::= 25E6 in NR3 format
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:BWLimit 
{{0 | OFF} | {1 | 
ON}} (see page 205)
:CHANnel<n>:BWLimit? 
(see page 205)
{0 | 1}
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:COUPling 
<coupling> (see 
page 206)
:CHANnel<n>:COUPling? 
(see page 206)
<coupling> ::= {AC | DC}
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:DISPlay 
{{0 | OFF} | {1 | 
ON}} (see page 207)
:CHANnel<n>:DISPlay? 
(see page 207)
{0 | 1}
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:IMPedance 
<impedance> (see 
page 208)
:CHANnel<n>:IMPedance
? (see page 208)
<impedance> ::= ONEMeg
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:INVert 
{{0 | OFF} | {1 | 
ON}} (see page 209)
:CHANnel<n>:INVert? 
(see page 209)
{0 | 1}
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:LABel 
<string> (see 
page 210)
:CHANnel<n>:LABel? 
(see page 210)
<string> ::= any series of 10 or 
less ASCII characters enclosed in 
quotation marks
<n> ::= 1 to (# analog channels) 
in NR1 format

#### Guide page 202

202 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands
 
:CHANnel<n>:OFFSet 
<offset>[suffix] (see 
page 211)
:CHANnel<n>:OFFSet? 
(see page 211)
<offset> ::= Vertical offset 
value in NR3 format
[suffix] ::= {V | mV}
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:PROBe 
<attenuation> (see 
page 212)
:CHANnel<n>:PROBe? 
(see page 212)
<attenuation> ::= Probe 
attenuation ratio in NR3 format
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:PROBe:HEA
D[:TYPE] <head_param> 
(see page 213)
:CHANnel<n>:PROBe:HEA
D[:TYPE]? (see 
page 213)
<head_param> ::= {SEND0 | SEND6 | 
SEND12 | SEND20 | DIFF0 | DIFF6 | 
DIFF12 | DIFF20 | NONE}
<n> ::= 1 to (# analog channels) 
in NR1 format
n/a :CHANnel<n>:PROBe:ID? 
(see page 214)
<probe id> ::= unquoted ASCII 
string up to 11 characters
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:PROBe:SKE
W <skew_value> (see 
page 215)
:CHANnel<n>:PROBe:SKE
W? (see page 215)
<skew_value> ::= -100 ns to +100 
ns in NR3 format
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:PROBe:STY
Pe <signal type> (see 
page 216)
:CHANnel<n>:PROBe:STY
Pe? (see page 216)
<signal type> ::= {DIFFerential | 
SINGle}
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:PROTectio
n (see page 217)
:CHANnel<n>:PROTectio
n? (see page 217)
NORM
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:RANGe 
<range>[suffix] (see 
page 218)
:CHANnel<n>:RANGe? 
(see page 218)
<range> ::= Vertical full-scale 
range value in NR3 format
[suffix] ::= {V | mV}
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:SCALe 
<scale>[suffix] (see 
page 219)
:CHANnel<n>:SCALe? 
(see page 219)
<scale> ::= Vertical units per 
division value in NR3 format
[suffix] ::= {V | mV}
<n> ::= 1 to (# analog channels) 
in NR1 format
Table 55 :CHANnel<n> Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 203

:CHANnel<n> Commands 10
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 203
 
Introduction to
:CHANnel<n>
Commands
<n> ::= 1 to (# analog channels) in NR1 format
The CHANnel<n> subsystem commands control an analog channel (vertical or 
Y-axis of the oscilloscope). Channels are independently programmable for all 
offset, probe, coupling, bandwidth limit, inversion, vernier, and range (scale) 
functions. The channel number (1 or 2) specified in the command selects the 
analog channel that is affected by the command.
A label command provides identifying annotations of up to 10 characters.
You can toggle the channel displays on and off with the :CHANnel<n>:DISPlay 
command as well as with the root level commands :VIEW and :BLANk.
Reporting the Setup
Use :CHANnel1? or :CHANnel2? to query setup information for the CHANnel<n> 
subsystem.
Return Format
The following are sample responses from the :CHANnel<n>? query. In this case, 
the query was issued following a *RST command.
:CHAN1:RANG +40.0E+00;OFFS +0.00000E+00;COUP DC;IMP ONEM;DISP 1;BWL 0;
INV 0;LAB "1";UNIT VOLT;PROB +10E+00;PROB:SKEW +0.00E+00;STYP SING
:CHANnel<n>:UNITs 
<units> (see page 220)
:CHANnel<n>:UNITs? 
(see page 220)
<units> ::= {VOLT | AMPere}
<n> ::= 1 to (# analog channels) 
in NR1 format
:CHANnel<n>:VERNier 
{{0 | OFF} | {1 | 
ON}} (see page 221)
:CHANnel<n>:VERNier? 
(see page 221)
{0 | 1}
<n> ::= 1 to (# analog channels) 
in NR1 format
Table 55 :CHANnel<n> Commands Summary (continued)
Command Query Options and Query Returns
NOTE The obsolete CHANnel subsystem is supported.


<a id="channel-n-bandwidth"></a>
### `:CHANnel<n>:BANDwidth`

Guide page: 204.

#### Guide page 204

204 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands
 
:CHANnel<n>:BANDwidth
 (see page 786)
Command Syntax :CHANnel<n>:BANDwidth <limit>
<limit> ::= 25E6 in NR3 format
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:BANDwidth command sets the bandwidth limit value and turns 
on bandwidth limiting (see the :CHANnel<n>:BWLimit command).
For waveforms with frequencies below the bandwidth limit, turning the bandwidth 
limit on removes unwanted high frequency noise from the waveform.
Bandwidth limit also limits the trigger signal path of the channel.
While you can request any limit; the oscilloscope will choose the only bandwidth 
limit available, 25 MHz.
Query Syntax :CHANnel<n>:BANDwidth? [MAXimum]
The :CHANnel<n>:BANDwidth? query returns the current setting of the low-pass 
filter.
If the bandwidth limit is off, the query returns the full bandwidth of the 
oscilloscope.
When the MAXimum parameter is used, the oscilloscope's maximum possible 
bandwidth is returned.
Return Format <limit><NL>
<limit> ::= 25E6 or full bandwidth in NR3 format
See Also ??":CHANnel<n>:BWLimit" on page 205


<a id="channel-n-bwlimit"></a>
### `:CHANnel<n>:BWLimit`

Guide page: 205.

#### Guide page 205

:CHANnel<n> Commands 10
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 205
 
:CHANnel<n>:BWLimit
 (see page 786)
Command Syntax :CHANnel<n>:BWLimit <bwlimit>
<bwlimit> ::= {{1 | ON} | {0 | OFF}
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:BWLimit command controls an internal low-pass filter. When 
the filter is on, the bandwidth of the specified channel is limited to approximately 
25 MHz.
Query Syntax :CHANnel<n>:BWLimit?
The :CHANnel<n>:BWLimit? query returns the current setting of the low-pass 
filter.
Return Format <bwlimit><NL>
<bwlimit> ::= {1 | 0}
See Also ??"Introduction to :CHANnel<n> Commands" on page 203


<a id="channel-n-coupling"></a>
### `:CHANnel<n>:COUPling`

Guide page: 206.

#### Guide page 206

206 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands
 
:CHANnel<n>:COUPling
 (see page 786)
Command Syntax :CHANnel<n>:COUPling <coupling>
<coupling> ::= {AC | DC}
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:COUPling command selects the input coupling for the specified 
channel. The coupling for each analog channel can be set to AC or DC.
Query Syntax :CHANnel<n>:COUPling?
The :CHANnel<n>:COUPling? query returns the current coupling for the specified 
channel.
Return Format <coupling value><NL>
<coupling value> ::= {AC | DC}
See Also ??"Introduction to :CHANnel<n> Commands" on page 203


<a id="channel-n-display"></a>
### `:CHANnel<n>:DISPlay`

Guide page: 207.

#### Guide page 207

:CHANnel<n> Commands 10
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 207
 
:CHANnel<n>:DISPlay
 (see page 786)
Command Syntax :CHANnel<n>:DISPlay <display value>
<display value> ::= {{1 | ON} | {0 | OFF}}
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:DISPlay command turns the display of the specified channel on 
or off.
Query Syntax :CHANnel<n>:DISPlay?
The :CHANnel<n>:DISPlay? query returns the current display setting for the 
specified channel.
Return Format <display value><NL>
<display value> ::= {1 | 0}
See Also ??"Introduction to :CHANnel<n> Commands" on page 203
??":VIEW" on page 165
??":BLANk" on page 142
??":STATus" on page 162


<a id="channel-n-impedance"></a>
### `:CHANnel<n>:IMPedance`

Guide page: 208.

#### Guide page 208

208 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands
 
:CHANnel<n>:IMPedance
 (see page 786)
Command Syntax :CHANnel<n>:IMPedance <impedance>
<impedance> ::= ONEMeg
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:IMPedance command selects the input impedance setting for 
the specified analog channel. The only legal value for this command is ONEMeg 
(1 M峏).
Query Syntax :CHANnel<n>:IMPedance?
The :CHANnel<n>:IMPedance? query returns the current input impedance setting 
for the specified channel.
Return Format <impedance value><NL>
<impedance value> ::= ONEM
See Also ??"Introduction to :CHANnel<n> Commands" on page 203


<a id="channel-n-invert"></a>
### `:CHANnel<n>:INVert`

Guide page: 209.

#### Guide page 209

:CHANnel<n> Commands 10
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 209
 
:CHANnel<n>:INVert
 (see page 786)
Command Syntax :CHANnel<n>:INVert <invert value>
<invert value> ::= {{1 | ON} | {0 | OFF}
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:INVert command selects whether or not to invert the input 
signal for the specified channel. The inversion may be 1 (ON/inverted) or 0 
(OFF/not inverted).
Query Syntax :CHANnel<n>:INVert?
The :CHANnel<n>:INVert? query returns the current state of the channel inversion.
Return Format <invert value><NL>
<invert value> ::= {0 | 1}
See Also ??"Introduction to :CHANnel<n> Commands" on page 203


<a id="channel-n-label"></a>
### `:CHANnel<n>:LABel`

Guide page: 210.

#### Guide page 210

210 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands
 
:CHANnel<n>:LABel
 (see page 786)
Command Syntax :CHANnel<n>:LABel <string>
<string> ::= quoted ASCII string
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:LABel command sets the analog channel label to the string that 
follows. Setting a label for a channel also adds the name to the label list in 
non-volatile memory (replacing the oldest label in the list).
Query Syntax :CHANnel<n>:LABel?
The :CHANnel<n>:LABel? query returns the label associated with a particular 
analog channel.
Return Format <string><NL>
<string> ::= quoted ASCII string
See Also ??"Introduction to :CHANnel<n> Commands" on page 203
??":DISPlay:LABel" on page 236
??":DISPlay:LABList" on page 237
Example Code ' LABEL - This command allows you to write a name (10 characters
' maximum) next to the channel number. It is not necessary, but
' can be useful for organizing the display.
myScope.WriteString ":CHANnel1:LABel ""CAL 1""" ' Label ch1 "CAL 1".
myScope.WriteString ":CHANnel2:LABel ""CAL2""" ' Label ch1 "CAL2".
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795
NOTE Label strings are 10 characters or less, and may contain any commonly used ASCII characters. Labels with more than 10 characters are truncated to 10 characters. Lower case characters 
are converted to upper case.


<a id="channel-n-offset"></a>
### `:CHANnel<n>:OFFSet`

Guide page: 211.

#### Guide page 211

:CHANnel<n> Commands 10
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 211
 
:CHANnel<n>:OFFSet
 (see page 786)
Command Syntax :CHANnel<n>:OFFSet <offset> [<suffix>]
<offset> ::= Vertical offset value in NR3 format
<suffix> ::= {V | mV}
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:OFFSet command sets the value that is represented at center 
screen for the selected channel. The range of legal values varies with the value set 
by the :CHANnel<n>:RANGe and :CHANnel<n>:SCALe commands. If you set the 
offset to a value outside of the legal range, the offset value is automatically set to 
the nearest legal value. Legal values are affected by the probe attenuation setting.
Query Syntax :CHANnel<n>:OFFSet?
The :CHANnel<n>:OFFSet? query returns the current offset value for the selected 
channel.
Return Format <offset><NL>
<offset> ::= Vertical offset value in NR3 format
See Also ??"Introduction to :CHANnel<n> Commands" on page 203
??":CHANnel<n>:RANGe" on page 218
??":CHANnel<n>:SCALe" on page 219
??":CHANnel<n>:PROBe" on page 212


<a id="channel-n-probe"></a>
### `:CHANnel<n>:PROBe`

Guide page: 212.

#### Guide page 212

212 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands
 
:CHANnel<n>:PROBe
 (see page 786)
Command Syntax :CHANnel<n>:PROBe <attenuation>
<attenuation> ::= probe attenuation ratio in NR3 format
<n> ::= 1 to (# analog channels) in NR1 format
The obsolete attenuation values X1, X10, X20, X100 are also supported.
The :CHANnel<n>:PROBe command specifies the probe attenuation factor for the 
selected channel. The probe attenuation factor may be 0.1 to 10000. This 
command does not change the actual input sensitivity of the oscilloscope. It 
changes the reference constants for scaling the display factors, for making 
automatic measurements, and for setting trigger levels.
Query Syntax :CHANnel<n>:PROBe?
The :CHANnel<n>:PROBe? query returns the current probe attenuation factor for 
the selected channel.
Return Format <attenuation><NL>
<attenuation> ::= probe attenuation ratio in NR3 format
See Also ??"Introduction to :CHANnel<n> Commands" on page 203
??":CHANnel<n>:RANGe" on page 218
??":CHANnel<n>:SCALe" on page 219
??":CHANnel<n>:OFFSet" on page 211
Example Code ' CHANNEL_PROBE - Sets the probe attenuation factor for the selected
' channel. The probe attenuation factor may be set from 0.1 to 10000
.
myScope.WriteString ":CHANnel1:PROBe 10" ' Set Probe to 10:1.
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="channel-n-probe-head-type"></a>
### `:CHANnel<n>:PROBe:HEAD[:TYPE]`

Guide page: 213.

#### Guide page 213

:CHANnel<n> Commands 10
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 213
 
:CHANnel<n>:PROBe:HEAD[:TYPE]
 (see page 786)
Command Syntax
:CHANnel<n>:PROBe:HEAD[:TYPE] <head_param>
<head_param> ::= {SEND0 | SEND6 | SEND12 | SEND20 | DIFF0 | DIFF6
| DIFF12 | DIFF20 | NONE}
<n>::={1|2|3|4}
The :CHANnel<n>:PROBe:HEAD[:TYPE] command sets an analog channel probe 
head type and dB value. You can choose from:
?㏎END0 ??Single-ended, 0dB.
?㏎END6 ??Single-ended, 6dB.
??SEND12 ??Single-ended, 12dB.
??SEND20 ??Single-ended, 20dB.
??DIFF0 ??Differential, 0dB.
??DIFF6 ??Differential, 6dB.
??DIFF12 ??Differential, 12dB.
??DIFF20 ??Differential, 20dB.
Query Syntax :CHANnel<n>:PROBe:HEAD[:TYPE]?
The :CHANnel<n>:PROBe:HEAD[:TYPE]? query returns the current probe head 
type setting for the selected channel.
Return Format <head_param><NL>
<head_param> ::= {SEND0 | SEND6 | SEND12 | SEND20 | DIFF0 | DIFF6
| DIFF12 | DIFF20 | NONE}
See Also ??"Introduction to :CHANnel<n> Commands" on page 203
??":CHANnel<n>:PROBe" on page 212
??":CHANnel<n>:PROBe:ID" on page 214
??":CHANnel<n>:PROBe:SKEW" on page 215
??":CHANnel<n>:PROBe:STYPe" on page 216
NOTE This command is valid only for the 113xA Series probes.


<a id="channel-n-probe-id"></a>
### `:CHANnel<n>:PROBe:ID`

Guide page: 214.

#### Guide page 214

214 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands
 
:CHANnel<n>:PROBe:ID
 (see page 786)
Query Syntax :CHANnel<n>:PROBe:ID?
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:PROBe:ID? query returns the type of probe attached to the 
specified oscilloscope channel.
Return Format <probe id><NL>
<probe id> ::= unquoted ASCII string up to 11 characters
Some of the possible returned values are:
??1131A
??1132A
??1134A
??1147A
??1153A
??1154A
??1156A
??1157A
??1158A
??1159A
?∕utoProbe
??E2621A
??E2622A
??E2695A
??E2697A
??HP1152A
??HP1153A
?﹫ONE
?㎜robe
??Unknown
??Unsupported
See Also ??"Introduction to :CHANnel<n> Commands" on page 203


<a id="channel-n-probe-skew"></a>
### `:CHANnel<n>:PROBe:SKEW`

Guide page: 215.

#### Guide page 215

:CHANnel<n> Commands 10
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 215
 
:CHANnel<n>:PROBe:SKEW
 (see page 786)
Command Syntax :CHANnel<n>:PROBe:SKEW <skew value>
<skew value> ::= skew time in NR3 format
<skew value> ::= -100 ns to +100 ns
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:PROBe:SKEW command sets the channel-to-channel skew 
factor for the specified channel. Each analog channel can be adjusted + or -100 ns 
for a total of 200 ns difference between channels. You can use the oscilloscope's 
probe skew control to remove cable-delay errors between channels.
Query Syntax :CHANnel<n>:PROBe:SKEW?
The :CHANnel<n>:PROBe:SKEW? query returns the current probe skew setting for 
the selected channel.
Return Format <skew value><NL>
<skew value> ::= skew value in NR3 format
See Also ??"Introduction to :CHANnel<n> Commands" on page 203


<a id="channel-n-probe-stype"></a>
### `:CHANnel<n>:PROBe:STYPe`

Guide page: 216.

#### Guide page 216

216 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands
 
:CHANnel<n>:PROBe:STYPe
 (see page 786)
Command Syntax
:CHANnel<n>:PROBe:STYPe <signal type>
<signal type> ::= {DIFFerential | SINGle}
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:PROBe:STYPe command sets the channel probe signal type 
(STYPe) to differential or single-ended when using the 113xA Series probes and 
determines how offset is applied.
When single-ended is selected, the :CHANnel<n>:OFFset command changes the 
offset value of the probe amplifier. When differential is selected, the 
:CHANnel<n>:OFFset command changes the offset value of the channel amplifier.
Query Syntax :CHANnel<n>:PROBe:STYPe?
The :CHANnel<n>:PROBe:STYPe? query returns the current probe signal type 
setting for the selected channel.
Return Format <signal type><NL>
<signal type> ::= {DIFF | SING}
See Also ??"Introduction to :CHANnel<n> Commands" on page 203
??":CHANnel<n>:OFFSet" on page 211
NOTE This command is valid only for the 113xA Series probes.


<a id="channel-n-protection"></a>
### `:CHANnel<n>:PROTection`

Guide page: 217.

#### Guide page 217

:CHANnel<n> Commands 10
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 217
 
:CHANnel<n>:PROTection
 (see page 786)
Command Syntax :CHANnel<n>:PROTection[:CLEar]
<n> ::= 1 to (# analog channels) in NR1 format| 4}
With the 1000 X-Series oscilloscopes, the analog channel input impedance is 
always 1 M峏, so automatic overvoltage protection is not necessary (as it is for 
channels with 50峏 input impedance). There are no protection settings to clear, so 
the :CHANnel<n>:PROTection[:CLEar] command does nothing.
Query Syntax :CHANnel<n>:PROTection?
The :CHANnel<n>:PROTection query always returns NORM (normal).
Return Format NORM<NL>
See Also ??"Introduction to :CHANnel<n> Commands" on page 203
??":CHANnel<n>:COUPling" on page 206
??":CHANnel<n>:PROBe" on page 212


<a id="channel-n-range"></a>
### `:CHANnel<n>:RANGe`

Guide page: 218.

#### Guide page 218

218 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands
 
:CHANnel<n>:RANGe
 (see page 786)
Command Syntax :CHANnel<n>:RANGe <range>[<suffix>]
<range> ::= vertical full-scale range value in NR3 format
<suffix> ::= {V | mV}
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:RANGe command defines the full-scale vertical axis of the 
selected channel. When using 1:1 probe attenuation, legal values for the range are 
from 8 mV to 40 V.
If the probe attenuation is changed, the range value is multiplied by the probe 
attenuation factor.
Query Syntax :CHANnel<n>:RANGe?
The :CHANnel<n>:RANGe? query returns the current full-scale range setting for 
the specified channel.
Return Format <range_argument><NL>
<range_argument> ::= vertical full-scale range value in NR3 format
See Also ??"Introduction to :CHANnel<n> Commands" on page 203
??":CHANnel<n>:SCALe" on page 219
??":CHANnel<n>:PROBe" on page 212
Example Code ' CHANNEL_RANGE - Sets the full scale vertical range in volts. The
' range value is 8 times the volts per division.
myScope.WriteString ":CHANnel1:RANGe 8" ' Set the vertical range to
8 volts.
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="channel-n-scale"></a>
### `:CHANnel<n>:SCALe`

Guide page: 219.

#### Guide page 219

:CHANnel<n> Commands 10
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 219
 
:CHANnel<n>:SCALe
 (see page 786)
Command Syntax :CHANnel<n>:SCALe <scale>[<suffix>]
<scale> ::= vertical units per division in NR3 format
<suffix> ::= {V | mV}
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:SCALe command sets the vertical scale, or units per division, of 
the selected channel.
If the probe attenuation is changed, the scale value is multiplied by the probe's 
attenuation factor.
Query Syntax :CHANnel<n>:SCALe?
The :CHANnel<n>:SCALe? query returns the current scale setting for the specified 
channel.
Return Format <scale value><NL>
<scale value> ::= vertical units per division in NR3 format
See Also ??"Introduction to :CHANnel<n> Commands" on page 203
??":CHANnel<n>:RANGe" on page 218
??":CHANnel<n>:PROBe" on page 212


<a id="channel-n-units"></a>
### `:CHANnel<n>:UNITs`

Guide page: 220.

#### Guide page 220

220 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands
 
:CHANnel<n>:UNITs
 (see page 786)
Command Syntax :CHANnel<n>:UNITs <units>
<units> ::= {VOLT | AMPere}
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:UNITs command sets the measurement units for the connected 
probe. Select VOLT for a voltage probe and select AMPere for a current probe. 
Measurement results, channel sensitivity, and trigger level will reflect the 
measurement units you select.
Query Syntax :CHANnel<n>:UNITs?
The :CHANnel<n>:UNITs? query returns the current units setting for the specified 
channel.
Return Format <units><NL>
<units> ::= {VOLT | AMP}
See Also ??"Introduction to :CHANnel<n> Commands" on page 203
??":CHANnel<n>:RANGe" on page 218
??":CHANnel<n>:PROBe" on page 212
??":EXTernal:UNITs" on page 258


<a id="channel-n-vernier"></a>
### `:CHANnel<n>:VERNier`

Guide page: 221.

#### Guide page 221

:CHANnel<n> Commands 10
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 221
 
:CHANnel<n>:VERNier
 (see page 786)
Command Syntax :CHANnel<n>:VERNier <vernier value>
<vernier value> ::= {{1 | ON} | {0 | OFF}
<n> ::= 1 to (# analog channels) in NR1 format
The :CHANnel<n>:VERNier command specifies whether the channel's vernier (fine 
vertical adjustment) setting is ON (1) or OFF (0).
Query Syntax :CHANnel<n>:VERNier?
The :CHANnel<n>:VERNier? query returns the current state of the channel's 
vernier setting.
Return Format <vernier value><NL>
<vernier value> ::= {0 | 1}
See Also ??"Introduction to :CHANnel<n> Commands" on page 203

#### Guide page 222

222 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
10 :CHANnel<n> Commands

#### Guide page 223

223
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
11 :DEMO Commands
When the education kit is licensed (Option EDK), you can output demonstration 
signals on the oscilloscope's Demo terminal. See "Introduction to :DEMO 
Commands" on page 223.
Introduction to
:DEMO Commands
The :DEMO subsystem provides commands to output demonstration signals on 
the oscillosope's Demo terminal.
Reporting the Setup
Use :DEMO? to query setup information for the DEMO subsystem.
Return Format
The following is a sample response from the :DEMO? query. In this case, the query 
was issued following the *RST command.
:DEMO:FUNC SIN;OUTP 0
Table 56 :DEMO Commands Summary
Command Query Options and Query Returns
:DEMO:FUNCtion 
<signal> (see 
page 224)
:DEMO:FUNCtion? (see 
page 225)
<signal> ::= {SINusoid | NOISy | 
LFSine | AM | RFBurst | FMBurst | 
HARMonics | COUPling | RINGing | 
SINGle | CLK | TRANsition | BURSt 
| GLITch | UART | CAN | LIN}
:DEMO:OUTPut {{0 | 
OFF} | {1 | ON}} (see 
page 226)
:DEMO:OUTPut? (see 
page 226)
{0 | 1}


<a id="demo-function"></a>
### `:DEMO:FUNCtion`

Guide page: 224.

#### Guide page 224

224 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
11 :DEMO Commands
 
:DEMO:FUNCtion
 (see page 786)
Command Syntax :DEMO:FUNCtion <signal>
<signal> ::= {SINusoid | NOISy | LFSine | AM | RFBurst | FMBurst
| HARMonics | COUPling | RINGing | SINGle | CLK | TRANsition
| BURSt | GLITch | UART | CAN | LIN}
The :DEMO:FUNCtion command selects the type of demo signal:
Demo Signal Function Demo Terminal
SINusoid 250 kHz sine wave @ ~ 6 Vpp, 0 V offset
NOISy 1 kHz sine wave @ ~ 2.4 Vpp, 0.0 V offset, with ~ 0.5 Vpp of 
random noise added
LFSine 30 Hz sine wave @ ~2.7 Vpp, 0 V offset, with very narrow glitch 
near each positive peak
AM Amplitude modulated signal, ~ 3 Vpp, 0 V offset, with ~260 kHz 
carrier and sine envelope
RFBurst 5-cycle burst of a 10 MHz amplitude modulated sine wave @ ~ 
2.6 Vpp, 0 V offset occurring once every 4 ms
FMBurst FM burst, modulated from ~100 kHz to ~1 MHz, ~5.0 Vpp, 
~600 mV offset.
HARMonics 1 kHz sine wave @ ~3.5 Vpp, 0.0 V offset, with a ~2 kHz sine wave 
coupled in
COUPling 1 kHz square wave @ ~1 Vpp, 0.0 V offset, with a ~90 kHz sine 
wave with ~180 mVpp riding on top
RINGing 10 kHz digital pulse @ ~ 3 Vpp, 1.5 V offset, and ~24 弮s pulse 
width with ringing
SINGle ~24 弮s wide digital pulse with ringing @ ~ 3 Vpp, 1.5 V offset
Press the front panel Set Off Single-Shot softkey to cause the 
selected single-shot signal to be output.
CLK 50 kHz clock @ ~2 Vpp, 1 V offset, with infrequent glitch (1 glitch 
per 50,000 clocks)
TRANsition Digital pulse train with two different edge speeds @ ~ 3.5 Vpp, 
1.75 V offset
BURSt Burst of digital pulses that occur every 50 繕s @ ~ 3.6 Vpp, ~1.5 V 
offset
GLITch Burst of 6 digital pulses (plus infrequent glitch) that occurs once 
every 80 繕s @ ~3.6 Vpp, ~1.8 V offset

#### Guide page 225

:DEMO Commands 11
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 225
 
Query Syntax :DEMO:FUNCtion?
The :DEMO:FUNCtion? query returns the currently selected demo signal type.
Return Format <signal><NL>
<signal> ::= {SIN | NOIS | LFS | AM | RFB | FMB | HARM | COUP | RING
| SING | CLK | TRAN | BURS | GLIT | UART | CAN | LIN}
See Also ??"Introduction to :DEMO Commands" on page 223
UART Receive data (RX) with odd parity, 19.2 kbps, 8-bit words, LSB out 
1st, low idle @ ~2.8 Vpp, 1.4 V offset
CAN CAN_L, 125 kbps dominant-low, ~2.8 Vpp, ~1.4 V offset, available 
in DSOX1000-Series oscilloscope models only
LIN LIN, 19.2 kbs, ~2.8 Vpp, ~1.4 V offset, available in 
DSOX1000-Series oscilloscope models only
Demo Signal Function Demo Terminal


<a id="demo-output"></a>
### `:DEMO:OUTPut`

Guide page: 226.

#### Guide page 226

226 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
11 :DEMO Commands
 
:DEMO:OUTPut
 (see page 786)
Command Syntax :DEMO:OUTPut <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}
The :DEMO:OUTPut command specifies whether the demo signal output is ON (1) 
or OFF (0).
Query Syntax :DEMO:OUTPut?
The :DEMO:OUTPut? query returns the current state of the demo signal output 
setting.
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to :DEMO Commands" on page 223
??":DEMO:FUNCtion" on page 224

#### Guide page 227

227
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
12 :DISPlay Commands
Control how waveforms, graticule, and text are displayed and written on the 
screen. See "Introduction to :DISPlay Commands" on page 228.
Table 57 :DISPlay Commands Summary
Command Query Options and Query Returns
:DISPlay:ANNotation 
{{0 | OFF} | {1 | 
ON}} (see page 229)
:DISPlay:ANNotation? 
(see page 229)
{0 | 1}
:DISPlay:ANNotation:B
ACKground <mode> (see 
page 230)
:DISPlay:ANNotation:B
ACKground? (see 
page 230)
<mode> ::= {OPAQue | INVerted | 
TRANsparent}
:DISPlay:ANNotation:C
OLor <color> (see 
page 231)
:DISPlay:ANNotation:C
OLor? (see page 231)
<color> ::= {CH1 | CH2 | CH3 | 
CH4 | DIG | MATH | REF | MARKer | 
WHITe | RED}
:DISPlay:ANNotation:T
EXT <string> (see 
page 232)
:DISPlay:ANNotation:T
EXT? (see page 232)
<string> ::= quoted ASCII string 
(up to 254 characters)
:DISPlay:CLEar (see 
page 233)
n/a n/a
n/a :DISPlay:DATA? 
[<format>][,][<palett
e>] (see page 234)
<format> ::= {BMP | BMP8bit | 
PNG}
<palette> ::= {COLor | GRAYscale}
<display data> ::= data in IEEE 
488.2 # format
:DISPlay:INTensity:WA
Veform <value> (see 
page 235)
:DISPlay:INTensity:WA
Veform? (see page 235)
<value> ::= an integer from 0 to 
100 in NR1 format.
:DISPlay:LABel {{0 | 
OFF} | {1 | ON}} (see 
page 236)
:DISPlay:LABel? (see 
page 236)
{0 | 1}

#### Guide page 228

228 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
12 :DISPlay Commands
 
Introduction to
:DISPlay
Commands
The DISPlay subsystem is used to control the display storage and retrieval of 
waveform data, labels, and text. This subsystem allows the following actions:
??Clear the waveform area on the display.
??Turn vectors on or off.
??Set waveform persistence.
??Specify labels.
??Save and Recall display data.
Reporting the Setup
Use :DISPlay? to query the setup information for the DISPlay subsystem.
Return Format
The following is a sample response from the :DISPlay? query. In this case, the 
query was issued following a *RST command.
:DISP:LAB 0;VECT 1;PERS MIN
:DISPlay:LABList 
<binary block> (see 
page 237)
:DISPlay:LABList? 
(see page 237)
<binary block> ::= an ordered 
list of up to 75 labels, each 10 
characters maximum, separated by 
newline characters
:DISPlay:MENU:TIMeout 
{<value> | {OFF | 
MAX}} (see page 238)
:DISPlay:MENU:TIMeout
? (see page 238)
<value> ::= an integer from 5 to 
60 in NR1 format.
:DISPlay:PERSistence 
<value> (see page 239)
:DISPlay:PERSistence? 
(see page 239)
<value> ::= {MINimum | INFinite | 
<time>}
<time> ::= seconds in in NR3 
format from 100E-3 to 60E0
:DISPlay:VECTors {1 | 
ON} (see page 240)
:DISPlay:VECTors? 
(see page 240)
1
Table 57 :DISPlay Commands Summary (continued)
Command Query Options and Query Returns


<a id="display-annotation"></a>
### `:DISPlay:ANNotation`

Guide page: 229.

#### Guide page 229

:DISPlay Commands 12
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 229
 
:DISPlay:ANNotation
 (see page 786)
Command Syntax :DISPlay:ANNotation <setting>
<setting> ::= {{1 | ON} | {0 | OFF}}
The :DISPlay:ANNotation command turns the annotation on and off. When on, the 
annotation appears in the upper left corner of the oscilloscope's display.
The annotation is useful for documentation purposes, to add notes before 
capturing screens.
Query Syntax :DISPlay:ANNotation?
The :DISPlay:ANNotation? query returns the annotation setting.
Return Format <value><NL>
<value> ::= {0 | 1}
See Also ??":DISPlay:ANNotation:TEXT" on page 232
??":DISPlay:ANNotation:COLor" on page 231
??":DISPlay:ANNotation:BACKground" on page 230
??"Introduction to :DISPlay Commands" on page 228


<a id="display-annotation-background"></a>
### `:DISPlay:ANNotation:BACKground`

Guide page: 230.

#### Guide page 230

230 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
12 :DISPlay Commands
 
:DISPlay:ANNotation:BACKground
 (see page 786)
Command Syntax :DISPlay:ANNotation:BACKground <mode>
<mode> ::= {OPAQue | INVerted | TRANsparent}
The :DISPlay:ANNotation:BACKground command specifies the background of the 
annotation:
??OPAQue ??the annotation has a solid background.
??INVerted ??the annotation's foreground and background colors are switched.
??TRANsparent ??the annotation has a transparent background.
Query Syntax :DISPlay:ANNotation:BACKground?
The :DISPlay:ANNotation:BACKground? query returns the specified annotation 
background mode.
Return Format <mode><NL>
<mode> ::= {OPAQ | INV | TRAN}
See Also ??":DISPlay:ANNotation" on page 229
??":DISPlay:ANNotation:TEXT" on page 232
??":DISPlay:ANNotation:COLor" on page 231
??"Introduction to :DISPlay Commands" on page 228


<a id="display-annotation-color"></a>
### `:DISPlay:ANNotation:COLor`

Guide page: 231.

#### Guide page 231

:DISPlay Commands 12
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 231
 
:DISPlay:ANNotation:COLor
 (see page 786)
Command Syntax :DISPlay:ANNotation:COLor <color>
<color> ::= {CH1 | CH2 | CH3 | CH4 | DIG | MATH | REF | MARKer | WHITe
| RED}
The :DISPlay:ANNotation:COLor command specifies the annotation color. You can 
choose white, red, or colors that match analog channels, digital channels, math 
waveforms, reference waveforms, or markers.
Query Syntax :DISPlay:ANNotation:COLor?
The :DISPlay:ANNotation:COLor? query returns the specified annotation color.
Return Format <color><NL>
<color> ::= {CH1 | CH2 | CH3 | CH4 | DIG | MATH | REF | MARK | WHIT
| RED}
See Also ??":DISPlay:ANNotation" on page 229
??":DISPlay:ANNotation:TEXT" on page 232
??":DISPlay:ANNotation:BACKground" on page 230
??"Introduction to :DISPlay Commands" on page 228


<a id="display-annotation-text"></a>
### `:DISPlay:ANNotation:TEXT`

Guide page: 232.

#### Guide page 232

232 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
12 :DISPlay Commands
 
:DISPlay:ANNotation:TEXT
 (see page 786)
Command Syntax :DISPlay:ANNotation:TEXT <string>
<string> ::= quoted ASCII string (up to 254 characters)
The :DISPlay:ANNotation:TEXT command specifies the annotation string. The 
annotation string can contain as many characters as will fit in the Edit Annotation 
box on the oscilloscope's screen, up to 254 characters.
You can include a carriage return in the annotation string using the characters "\
n". Note that this is not a new line character but the actual "\" (backslash) and "n" 
characters in the string. Carriage returns lessen the number of characters 
available for the annotation string.
Use :DISPlay:ANNotation:TEXT "" to remotely clear the annotation text. (Two sets 
of quote marks without a space between them creates a NULL string.)
Query Syntax :DISPlay:ANNotation:TEXT?
The :DISPlay:ANNotation:TEXT? query returns the specified annotation text.
When carriage returns are present in the annotation text, they are returned as the 
actual carriage return character (ASCII 0x0D).
Return Format <string><NL>
<string> ::= quoted ASCII string
See Also ??":DISPlay:ANNotation" on page 229
??":DISPlay:ANNotation:COLor" on page 231
??":DISPlay:ANNotation:BACKground" on page 230
??"Introduction to :DISPlay Commands" on page 228


<a id="display-clear"></a>
### `:DISPlay:CLEar`

Guide page: 233.

#### Guide page 233

:DISPlay Commands 12
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 233
 
:DISPlay:CLEar
 (see page 786)
Command Syntax :DISPlay:CLEar
The :DISPlay:CLEar command clears the display and resets all associated 
measurements. If the oscilloscope is stopped, all currently displayed data is 
erased. If the oscilloscope is running, all of the data for active channels and 
functions is erased; however, new data is displayed on the next acquisition.
See Also ??"Introduction to :DISPlay Commands" on page 228


<a id="display-data"></a>
### `:DISPlay:DATA`

Guide page: 234.

#### Guide page 234

234 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
12 :DISPlay Commands
 
:DISPlay:DATA
 (see page 786)
Query Syntax :DISPlay:DATA? [<format>][,][<palette>]
<format> ::= {BMP | BMP8bit | PNG}
<palette> ::= {COLor | GRAYscale}
The :DISPlay:DATA? query reads screen image data. You can choose 24-bit BMP, 
8-bit BMP8bit, or 24-bit PNG formats in color or grayscale.
If no format or palette option is specified, the screen image is returned in BMP, 
COLor format.
Screen image data is returned in the IEEE-488.2 # binary block data format.
Return Format <display data><NL>
<display data> ::= binary block data in IEEE-488.2 # format.
See Also ??"Introduction to :DISPlay Commands" on page 228
??":HARDcopy:INKSaver" on page 317
??":PRINt" on page 158
??"*RCL (Recall)" on page 120
??"*SAV (Save)" on page 124
??":VIEW" on page 165
Example Code ' IMAGE_TRANSFER - In this example, we will query for the image data
' with ":DISPlay:DATA?", read the data, and then save it to a file.
Dim byteData() As Byte
myScope.IO.Timeout = 15000
myScope.WriteString ":DISPlay:DATA? BMP, COLOR"
byteData = myScope.ReadIEEEBlock(BinaryType_UI1)
' Output display data to a file:
strPath = "c:\scope\data\screen.bmp"
' Remove file if it exists.
If Len(Dir(strPath)) Then
Kill strPath
End If
Close #1 ' If #1 is open, close it.
Open strPath For Binary Access Write Lock Write As #1 ' Open file f
or output.
Put #1, , byteData ' Write data.
Close #1 ' Close file.
myScope.IO.Timeout = 5000
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="display-intensity-waveform"></a>
### `:DISPlay:INTensity:WAVeform`

Guide page: 235.

#### Guide page 235

:DISPlay Commands 12
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 235
 
:DISPlay:INTensity:WAVeform
 (see page 786)
Command Syntax :DISPlay:INTensity:WAVeform <value>
<value> ::= an integer from 0 to 100 in NR1 format.
The :DISPlay:INTensity:WAVeform command sets the waveform intensity.
This is the same as adjusting the front panel [Intensity] knob.
Query Syntax :DISPlay:INTensity:WAVeform?
The :DISPlay:INTensity:WAVeform? query returns the waveform intensity setting.
Return Format <value><NL>
<value> ::= an integer from 0 to 100 in NR1 format.
See Also ??"Introduction to :DISPlay Commands" on page 228


<a id="display-label"></a>
### `:DISPlay:LABel`

Guide page: 236.

#### Guide page 236

236 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
12 :DISPlay Commands
 
:DISPlay:LABel
 (see page 786)
Command Syntax :DISPlay:LABel <value>
<value> ::= {{1 | ON} | {0 | OFF}}
The :DISPlay:LABel command turns the analog channel labels on and off.
Query Syntax :DISPlay:LABel?
The :DISPlay:LABel? query returns the display mode of the analog channel labels.
Return Format <value><NL>
<value> ::= {0 | 1}
See Also ??"Introduction to :DISPlay Commands" on page 228
??":CHANnel<n>:LABel" on page 210
Example Code ' DISP_LABEL
' - Turns label names ON or OFF on the analyzer display.
myScope.WriteString ":DISPlay:LABel ON" ' Turn on labels.
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="display-lablist"></a>
### `:DISPlay:LABList`

Guide page: 237.

#### Guide page 237

:DISPlay Commands 12
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 237
 
:DISPlay:LABList
 (see page 786)
Command Syntax :DISPlay:LABList <binary block data>
<binary block> ::= an ordered list of up to 75 labels, a maximum of 10
characters each, separated by newline characters.
The :DISPlay:LABList command adds labels to the label list. Labels are added in 
alphabetical order.
Query Syntax :DISPlay:LABList?
The :DISPlay:LABList? query returns the label list.
Return Format <binary block><NL>
<binary block> ::= an ordered list of up to 75 labels, a maximum of 10
characters each, separated by newline characters.
See Also ??"Introduction to :DISPlay Commands" on page 228
??":DISPlay:LABel" on page 236
??":CHANnel<n>:LABel" on page 210
NOTE Labels that begin with the same alphabetic base string followed by decimal digits are considered duplicate labels. Duplicate labels are not added to the label list. For example, if 
label "A0" is in the list and you try to add a new label called "A123456789", the new label is 
not added.


<a id="display-menu-timeout"></a>
### `:DISPlay:MENU:TIMeout`

Guide page: 238.

#### Guide page 238

238 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
12 :DISPlay Commands
 
:DISPlay:MENU:TIMeout
 (see page 786)
Command Syntax :DISPlay:MENU:TIMeout {<value> | {OFF | MAX}}
<value> ::= an integer from 5 to 60 in NR1 format.
The :DISPlay:MENU:TIMeout command sets the softkey menu timeout period. OFF 
and MAX are equivalent.
Query Syntax :DISPlay:MENU:TIMeout?
The :DISPlay:MENU:TIMeout? query returns the softkey menu timeout period 
setting.
Return Format <value><NL>
<value> ::= an integer from 5 to 60 in NR1 format or OFF.


<a id="display-persistence"></a>
### `:DISPlay:PERSistence`

Guide page: 239.

#### Guide page 239

:DISPlay Commands 12
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 239
 
:DISPlay:PERSistence
 (see page 786)
Command Syntax :DISPlay:PERSistence <value>
<value> ::= {MINimum | INFinite | <time>}
<time> ::= seconds in in NR3 format from 100E-3 to 60E0
The :DISPlay:PERSistence command specifies the persistence setting:
??MINimum ??indicates zero persistence.
??INFinite ??indicates infinite persistence.
??<time> ??for variable persistence, that is, you can specify how long acquisitions 
remain on the screen.
Use the :DISPlay:CLEar command to erase points stored by persistence.
Query Syntax :DISPlay:PERSistence?
The :DISPlay:PERSistence? query returns the specified persistence value.
Return Format <value><NL>
<value> ::= {MIN | INF | <time>}
See Also ??"Introduction to :DISPlay Commands" on page 228
??":DISPlay:CLEar" on page 233


<a id="display-vectors"></a>
### `:DISPlay:VECTors`

Guide page: 240.

#### Guide page 240

240 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
12 :DISPlay Commands
 
:DISPlay:VECTors
 (see page 786)
Command Syntax :DISPlay:VECTors <vectors>
<vectors> ::= {1 | ON}
The only legal value for the :DISPlay:VECTors command is ON (or 1). This specifies 
that lines are drawn between acquired data points on the screen.
Query Syntax :DISPlay:VECTors?
The :DISPlay:VECTors? query returns the vectors setting.
Return Format <vectors><NL>
<vectors> ::= 1
See Also ??"Introduction to :DISPlay Commands" on page 228

#### Guide page 241

241
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
13 :DVM Commands
When the optional DSOXDVM digital voltmeter analysis feature is licensed, these 
commands control the digital voltmeter (DVM) feature.
Table 58 :DVM Commands Summary
Command Query Options and Query Returns
:DVM:ARANge {{0 | 
OFF} | {1 | ON}} (see 
page 242)
:DVM:ARANge? (see 
page 242)
{0 | 1}
n/a :DVM:CURRent? (see 
page 243)
<dvm_value> ::= floating-point 
number in NR3 format
:DVM:ENABle {{0 | 
OFF} | {1 | ON}} (see 
page 244)
:DVM:ENABle? (see 
page 244)
{0 | 1}
n/a :DVM:FREQuency? (see 
page 243)
<freq_value> ::= floating-point 
number in NR3 format
:DVM:MODE <mode> (see 
page 246)
:DVM:MODE? (see 
page 246)
<dvm_mode> ::= {ACRMs | DC | 
DCRMs | FREQuency}
:DVM:SOURce <source> 
(see page 247)
:DVM:SOURce? (see 
page 247)
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) 
in NR1 format


<a id="dvm-arange"></a>
### `:DVM:ARANge`

Guide page: 242.

#### Guide page 242

242 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
13 :DVM Commands
 
:DVM:ARANge
 (see page 786)
Command Syntax :DVM:ARANge <setting>
<setting> ::= {{OFF | 0} | {ON | 1}}
If the selected digital voltmeter (DVM) source channel is not used in oscilloscope 
triggering, the :DVM:ARANge command turns the digital voltmeter's Auto Range 
capability on or off.
??When on, the DVM channel's vertical scale, vertical (ground level) position, and 
trigger (threshold voltage) level (used for the counter frequency measurement) 
are automatically adjusted.
The Auto Range capability overrides attempted adjustments of the channel's 
vertical scale and position.
??When off, you can adjust the channel's vertical scale and position normally.
Query Syntax :DVM:ARANge?
The :DVM:ARANge? query returns a flag indicating whether the digital voltmeter's 
Auto Range capability is on or off.
Return Format <setting><NL>
<setting> ::= {0 | 1}
See Also ??":DVM:SOURce" on page 247
??":DVM:ENABle" on page 244
??":DVM:MODE" on page 246


<a id="dvm-current"></a>
### `:DVM:CURRent`

Guide page: 243.

#### Guide page 243

:DVM Commands 13
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 243
 
:DVM:CURRent
 (see page 786)
Query Syntax :DVM:CURRent?
The :DVM:CURRent? query returns the displayed 3-digit DVM value based on the 
current mode.
Return Format <dvm_value><NL>
<dvm_value> ::= floating-point number in NR3 format
See Also ??":DVM:SOURce" on page 247
??":DVM:ENABle" on page 244
??":DVM:MODE" on page 246
??":DVM:FREQuency" on page 245
NOTE It can take up to a few seconds after DVM analysis is enabled before this query starts to produce good results, that is, results other than +9.9E+37. To wait for good values after DVM 
analysis is enabled, programs should loop until a value less than +9.9E+37 is returned.


<a id="dvm-enable"></a>
### `:DVM:ENABle`

Guide page: 244.

#### Guide page 244

244 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
13 :DVM Commands
 
:DVM:ENABle
 (see page 786)
Command Syntax :DVM:ENABle <setting>
<setting> ::= {{OFF | 0} | {ON | 1}}
The :DVM:ENABle command turns the digital voltmeter (DVM) analysis feature on 
or off.
Query Syntax :DVM:ENABle?
The :DVM:ENABle? query returns a flag indicating whether the digital voltmeter 
(DVM) analysis feature is on or off.
Return Format <setting><NL>
<setting> ::= {0 | 1}
See Also ??":DVM:SOURce" on page 247
??":DVM:MODE" on page 246
??":DVM:ARANge" on page 242


<a id="dvm-frequency"></a>
### `:DVM:FREQuency`

Guide page: 245.

#### Guide page 245

:DVM Commands 13
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 245
 
:DVM:FREQuency
 (see page 786)
Query Syntax :DVM:FREQuency?
The :DVM:FREQuency? query returns the displayed 5-digit frequency value that is 
displayed below the main DVM value.
If the requirements for the DVM FREQuency mode are not met (see ":DVM:MODE" 
on page 246), this query will return 9.9E+37.
Return Format <freq_value><NL>
<freq_value> ::= floating-point number in NR3 format
See Also ??":DVM:SOURce" on page 247
??":DVM:ENABle" on page 244
??":DVM:MODE" on page 246
??":DVM:CURRent" on page 243


<a id="dvm-mode"></a>
### `:DVM:MODE`

Guide page: 246.

#### Guide page 246

246 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
13 :DVM Commands
 
:DVM:MODE
 (see page 786)
Command Syntax :DVM:MODE <dvm_mode>
<dvm_mode> ::= {ACRMs | DC | DCRMs | FREQuency}
The :DVM:MODE command sets the digital voltmenter (DVM) mode:
??ACRMs ??displays the root-mean-square value of the acquired data, with the 
DC component removed.
??DC ??displays the DC value of the acquired data.
??DCRMs ??displays the root-mean-square value of the acquired data.
??FREQuency ??displays the frequency counter measurement. Requires the EDGE 
or GLITch trigger mode, and the DVM source and the trigger source must be 
the same analog channel.
Query Syntax :DVM:MODE?
The :DVM:MODE? query returns the selected DVM mode.
Return Format <dvm_mode><NL>
<dvm_mode> ::= {ACRM | DC | DCRM | FREQ}
See Also ??":DVM:ENABle" on page 244
??":DVM:SOURce" on page 247
??":DVM:ARANge" on page 242
??":DVM:CURRent" on page 243
??":DVM:FREQuency" on page 245
??":TRIGger:MODE" on page 582


<a id="dvm-source"></a>
### `:DVM:SOURce`

Guide page: 247.

#### Guide page 247

:DVM Commands 13
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 247
 
:DVM:SOURce
 (see page 786)
Command Syntax :DVM:SOURce <source>
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) in NR1 format
The :DVM:SOURce command sets the select the analog channel on which digital 
voltmeter (DVM) measurements are made.
The selected channel does not have to be on (displaying a waveform) in order for 
DVM measurements to be made.
Query Syntax :DVM:SOURce?
The :DVM:SOURce? query returns the selected DVM input source.
Return Format <source><NL>
<source> ::= {CHAN<n>}
<n> ::= 1 to (# analog channels) in NR1 format
See Also ??":DVM:ENABle" on page 244
??":DVM:MODE" on page 246
??":DVM:ARANge" on page 242
??":DVM:CURRent" on page 243
??":DVM:FREQuency" on page 245

#### Guide page 248

248 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
13 :DVM Commands

#### Guide page 249

249
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
14 :EXTernal Trigger Commands
Control the input characteristics of the external trigger input. See "Introduction to 
:EXTernal Trigger Commands" on page 250.
Table 59 :EXTernal Trigger Commands Summary
Command Query Options and Query Returns
:EXTernal:BWLimit 
<bwlimit> (see 
page 251)
:EXTernal:BWLimit? 
(see page 251)
<bwlimit> ::= {0 | OFF}
:EXTernal:DISPlay {{0 
| OFF} | {1 | ON}} 
(see page 252)
:EXTernal:DISPlay? 
(see page 252)
<setting> ::= {0 | 1}
:EXTernal:LABel 
<string> (see 
page 253)
:EXTernal:LABel? (see 
page 253)
<string> ::= quoted ASCII string.
:EXTernal:LEVel 
<level>[<suffix>] 
(see page 254)
:EXTernal:LEVel? (see 
page 254)
<value> ::= external trigger 
level value in NR3 format.
<suffix> ::= {V | mV}
:EXTernal:POSition 
<value> (see page 255)
:EXTernal:POSition? 
(see page 255)
<value> ::= Ext Trig waveform 
vertical position in divisions in 
NR3 format.
:EXTernal:PROBe 
<attenuation> (see 
page 256)
:EXTernal:PROBe? (see 
page 256)
<attenuation> ::= probe 
attenuation ratio in NR3 format
:EXTernal:RANGe 
<range>[<suffix>] 
(see page 257)
:EXTernal:RANGe? (see 
page 257)
<range> ::= vertical full-scale 
range value in NR3 format
<suffix> ::= {V | mV}
:EXTernal:UNITs 
<units> (see page 258)
:EXTernal:UNITs? (see 
page 258)
<units> ::= {VOLT | AMPere}

#### Guide page 250

250 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
14 :EXTernal Trigger Commands
 
Introduction to
:EXTernal Trigger
Commands
The EXTernal trigger subsystem commands control the input characteristics of the 
external trigger input. The probe factor, impedance, input range, input protection 
state, units, and bandwidth limit settings may all be queried. Depending on the 
instrument type, some settings may be changeable.
Reporting the Setup
Use :EXTernal? to query setup information for the EXTernal subsystem.
Return Format
The following is a sample response from the :EXTernal query. In this case, the 
query was issued following a *RST command.
:EXT:BWL 0;RANG +8E+00;UNIT VOLT;PROB +1.000E+00


<a id="external-bwlimit"></a>
### `:EXTernal:BWLimit`

Guide page: 251.

#### Guide page 251

:EXTernal Trigger Commands 14
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 251
 
:EXTernal:BWLimit
 (see page 786)
Command Syntax :EXTernal:BWLimit <bwlimit>
<bwlimit> ::= {0 | OFF}
The :EXTernal:BWLimit command is provided for product compatibility. The only 
legal value is 0 or OFF. Use the :TRIGger:HFReject command to limit bandwidth 
on the external trigger input.
Query Syntax :EXTernal:BWLimit?
The :EXTernal:BWLimit? query returns the current setting of the low-pass filter 
(always 0).
Return Format <bwlimit><NL>
<bwlimit> ::= 0
See Also ??"Introduction to :EXTernal Trigger Commands" on page 250
??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:HFReject" on page 577


<a id="external-display"></a>
### `:EXTernal:DISPlay`

Guide page: 252.

#### Guide page 252

252 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
14 :EXTernal Trigger Commands
 
:EXTernal:DISPlay
 (see page 786)
Command Syntax :EXTernal:DISPlay {{0 | OFF} | {1 | ON}}
The :EXTernal:DISPlay command turns the external trigger input display on or off.
Query Syntax :EXTernal:DISPlay?
The :EXTernal:DISPlay? query returns the external trigger input display setting.
Return Format <setting><NL>
<setting> ::= {0 | 1}
See Also ??":EXTernal:LEVel" on page 254


<a id="external-label"></a>
### `:EXTernal:LABel`

Guide page: 253.

#### Guide page 253

:EXTernal Trigger Commands 14
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 253
 
:EXTernal:LABel
 (see page 786)
Command Syntax :EXTernal:LABel <string>
<string> ::= quoted ASCII string.
The :EXTernal:LABel command sets the external trigger input's digital waveform 
label to the string that follows. Setting a label for the external waveform also adds 
the name to the label list in non-volatile memory (replacing the oldest label in the 
list).
Query Syntax :EXTernal:LABel?
The :EXTernal:LABel? query returns the label associated with the external trigger 
input's digital waveform.
Return Format <string><NL>
<string> ::= quoted ASCII string.
See Also ??":EXTernal:DISPlay" on page 252
??":DISPlay:LABel" on page 236
NOTE Label strings are 10 characters or less, and may contain any commonly used ASCII characters. Labels with more than 10 characters are truncated to 10 characters. Lower case characters 
are converted to upper case.


<a id="external-level"></a>
### `:EXTernal:LEVel`

Guide page: 254.

#### Guide page 254

254 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
14 :EXTernal Trigger Commands
 
:EXTernal:LEVel
 (see page 786)
Command Syntax :EXTernal:LEVel <level>[<suffix>]
<value> ::= external trigger level value in NR3 format.
<suffix> ::= {V | mV}
The :EXTernal:LEVel command sets the external trigger input threshold (trigger) 
voltage level.
Query Syntax :EXTernal:LEVel?
The :EXTernal:LEVel? query returns the external trigger input threshold voltage 
setting.
Return Format <value><NL>
See Also ??":EXTernal:DISPlay" on page 252


<a id="external-position"></a>
### `:EXTernal:POSition`

Guide page: 255.

#### Guide page 255

:EXTernal Trigger Commands 14
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 255
 
:EXTernal:POSition
 (see page 786)
Command Syntax :EXTernal:POSition <value>
<value> ::= Ext Trig waveform vertical position in divisions in NR3 form
at.
The :EXTernal:POSition command sets the external trigger input waveform's 
veritical position on the oscilloscope display.
When the external trigger input's waveform is displayed (see :EXTernal:DISPlay), a 
cyan digital waveform, based on the :EXTernal:LEVel threshold voltage, appears 
on the oscilloscope display. This waveform is one division tall, and the base of the 
waveform can be positioned from -3.5 divisions to 2.5 divisions.
Query Syntax :EXTernal:POSition?
The :EXTernal:POSition? query returns, in vertical divisions, the position of the 
external trigger input waveform.
Return Format <value><NL>
See Also ??":EXTernal:DISPlay" on page 252
??":EXTernal:LEVel" on page 254


<a id="external-probe"></a>
### `:EXTernal:PROBe`

Guide page: 256.

#### Guide page 256

256 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
14 :EXTernal Trigger Commands
 
:EXTernal:PROBe
 (see page 786)
Command Syntax :EXTernal:PROBe <attenuation>
<attenuation> ::= probe attenuation ratio in NR3 format
The :EXTernal:PROBe command specifies the probe attenuation factor for the 
external trigger. The probe attenuation factor may be 0.1 to 10000. This command 
does not change the actual input sensitivity of the oscilloscope. It changes the 
reference constants for scaling the display factors and for setting trigger levels.
If an AutoProbe probe is connected to the oscilloscope, the attenuation value 
cannot be changed from the sensed value. Attempting to set the oscilloscope to 
an attenuation value other than the sensed value produces an error.
Query Syntax :EXTernal:PROBe?
The :EXTernal:PROBe? query returns the current probe attenuation factor for the 
external trigger.
Return Format <attenuation><NL>
<attenuation> ::= probe attenuation ratio in NR3 format
See Also ??"Introduction to :EXTernal Trigger Commands" on page 250
??":EXTernal:RANGe" on page 257
??"Introduction to :TRIGger Commands" on page 573
??":CHANnel<n>:PROBe" on page 212


<a id="external-range"></a>
### `:EXTernal:RANGe`

Guide page: 257.

#### Guide page 257

:EXTernal Trigger Commands 14
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 257
 
:EXTernal:RANGe
 (see page 786)
Command Syntax :EXTernal:RANGe <range>[<suffix>]
<range> ::= vertical full-scale range value in NR3 format
<suffix> ::= {V | mV}
The :EXTernal:RANGe command sets the external trigger input signal range.
When using DSOX1000-Series oscilloscopes, this range is either 1.6 V or 8 V when 
you are using a 1:1 probe.
When using EDUX1000-Series oscilloscopes, this range is 8 V when you are using 
a 1:1 probe and cannot be changed.
If the probe attenuation is changed, the range value is multiplied by the probe 
attenuation factor.
Query Syntax :EXTernal:RANGe?
The :EXTernal:RANGe? query returns the current full-scale range setting for the 
external trigger.
Return Format <range_argument><NL>
<range_argument> ::= external trigger range value in NR3 format
See Also ??"Introduction to :EXTernal Trigger Commands" on page 250
??":EXTernal:PROBe" on page 256
??"Introduction to :TRIGger Commands" on page 573


<a id="external-units"></a>
### `:EXTernal:UNITs`

Guide page: 258.

#### Guide page 258

258 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
14 :EXTernal Trigger Commands
 
:EXTernal:UNITs
 (see page 786)
Command Syntax :EXTernal:UNITs <units>
<units> ::= {VOLT | AMPere}
The :EXTernal:UNITs command sets the measurement units for the probe 
connected to the external trigger input. Select VOLT for a voltage probe and select 
AMPere for a current probe. Measurement results, channel sensitivity, and trigger 
level will reflect the measurement units you select.
Query Syntax :EXTernal:UNITs?
The :CHANnel<n>:UNITs? query returns the current units setting for the external 
trigger.
Return Format <units><NL>
<units> ::= {VOLT | AMP}
See Also ??"Introduction to :EXTernal Trigger Commands" on page 250
??"Introduction to :TRIGger Commands" on page 573
??":EXTernal:RANGe" on page 257
??":EXTernal:PROBe" on page 256
??":CHANnel<n>:UNITs" on page 220

#### Guide page 259

259
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
15 :FFT Commands
Control functions in the measurement/storage module. See "Introduction to :FFT 
Commands" on page 260.
Table 60 :FFT Commands Summary
Command Query Options and Query Returns
:FFT:CENTer 
<frequency> (see 
page 261)
:FFT:CENTer? (see 
page 261)
<frequency> ::= the current 
center frequency in NR3 format. 
The range of legal values is from 
-25 GHz to 25 GHz.
:FFT:DISPlay {{0 | 
OFF} | {1 | ON}} (see 
page 262)
:FFT:DISPlay? (see 
page 262)
`<s>` ::= 1-6, in NR1 format.
{0 | 1}
:FFT:OFFSet <offset> 
(see page 263)
:FFT:OFFSet? (see 
page 263)
<offset> ::= the value at center 
screen in NR3 format.
:FFT:RANGe <range> 
(see page 264)
:FFT:RANGe? (see 
page 264)
<range> ::= the full-scale 
vertical axis value in NR3 
format.
:FFT:REFerence 
<level> (see page 265)
:FFT:REFerence? (see 
page 265)
<level> ::= the current reference 
level in NR3 format.
:FFT:SCALe 
<scale_value>[<suffix
>] (see page 266)
:FFT:SCALe? (see 
page 266)
<scale_value> ::= integer in NR1 
format.
<suffix> ::= dB
:FFT:SOURce1 <source> 
(see page 267)
:FFT:SOURce1? (see 
page 267)
<source> ::= {CHANnel<n> | 
FUNCtion<c> | MATH<c>}
<n> ::= 1 to (# analog channels) 
in NR1 format.
<c> ::= {1 | 2}
:FFT:SPAN <span> (see 
page 268)
:FFT:SPAN? (see 
page 268)
<span> ::= the current frequency 
span in NR3 format. Legal values 
are 1 Hz to 100 GHz.

#### Guide page 260

260 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
15 :FFT Commands
 
Introduction to
:FFT Commands
The FFT subsystem controls the FFT function in the oscilloscope.
Reporting the Setup
Use :FFT? to query setup information for the FFT subsystem.
Return Format
The following is a sample response from the :FFT? query. In this case, the query 
was issued following a *RST command.
:FFT:DISP 0;SOUR1 CHAN1;RANG +160E+00;OFFS -60.0000E+00;SPAN
+100.0000E+03;CENT +50.000000E+03;WIND HANN;VTYP DEC;DMODE
NORM;AVER:COUN 8
:FFT:VTYPe <units> 
(see page 269)
:FFT:VTYPe? (see 
page 269)
<units> ::= {DECibel | VRMS}
:FFT:WINDow <window> 
(see page 270)
:FFT:WINDow? (see 
page 270)
<window> ::= {RECTangular | 
HANNing | FLATtop | BHARris}
Table 60 :FFT Commands Summary (continued)
Command Query Options and Query Returns


<a id="fft-center"></a>
### `:FFT:CENTer`

Guide page: 261.

#### Guide page 261

:FFT Commands 15
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 261
 
:FFT:CENTer
 (see page 786)
Command Syntax :FFT:CENTer <frequency>
<frequency> ::= the current center frequency in NR3 format. The range
of legal values is from -25 GHz to 25 GHz.
The :FFT:CENTer command sets the center frequency when FFT (Fast Fourier 
Transform) is selected.
Query Syntax :FFT:CENTer?
The :FFT:CENTer? query returns the current center frequency in Hertz.
Return Format <frequency><NL>
<frequency> ::= the current center frequency in NR3 format. The range
of legal values is from -25 GHz to 25 GHz.
See Also ??":FFT:DISPlay" on page 262
??":FFT:OFFSet" on page 263
??":FFT:RANGe" on page 264
??":FFT:REFerence" on page 265
??":FFT:SCALe" on page 266
??":FFT:SOURce1" on page 267
??":FFT:SPAN" on page 268
??":FFT:VTYPe" on page 269
??":FFT:WINDow" on page 270
NOTE After a *RST (Reset) or :AUToscale command, the values returned by the :FFT:CENTer? and :FFT:SPAN? queries depend on the current :TIMebase:RANGe value. Once you change either 
the :FFT:CENTer or :FFT:SPAN value, they no longer track the :TIMebase:RANGe value.


<a id="fft-display"></a>
### `:FFT:DISPlay`

Guide page: 262.

#### Guide page 262

262 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
15 :FFT Commands
 
:FFT:DISPlay
 (see page 786)
Command Syntax :FFT:DISPlay {{0 | OFF} | {1 | ON}}
The :FFT:DISPlay command turns the display of the FFT function on or off.
When ON is selected, the FFT function is calculated and displayed.
When OFF is selected, the FFT function is neither calculated nor displayed.
Query Syntax :FFT:DISPlay?
The :FFT:DISPlay? query returns whether the function display is on or off.
Return Format <display><NL>
<display> ::= {0 | 1}
See Also ??":FFT:CENTer" on page 261
??":FFT:OFFSet" on page 263
??":FFT:RANGe" on page 264
??":FFT:REFerence" on page 265
??":FFT:SCALe" on page 266
??":FFT:SOURce1" on page 267
??":FFT:SPAN" on page 268
??":FFT:VTYPe" on page 269
??":FFT:WINDow" on page 270


<a id="fft-offset"></a>
### `:FFT:OFFSet`

Guide page: 263.

#### Guide page 263

:FFT Commands 15
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 263
 
:FFT:OFFSet
 (see page 786)
Command Syntax :FFT:OFFSet <offset>
<offset> ::= the value at center screen in NR3 format.
The :FFT:OFFSet command specifies the FFT vertical value represented at center 
screen.
If you set the offset to a value outside of the legal range, the offset value is 
automatically set to the nearest legal value.
Query Syntax :FFT:OFFSet?
The :FFT:OFFSet? query returns the current offset value for the FFT function.
Return Format <offset><NL>
<offset> ::= the value at center screen in NR3 format.
See Also ??":FFT:CENTer" on page 261
??":FFT:DISPlay" on page 262
??":FFT:RANGe" on page 264
??":FFT:REFerence" on page 265
??":FFT:SCALe" on page 266
??":FFT:SOURce1" on page 267
??":FFT:SPAN" on page 268
??":FFT:VTYPe" on page 269
??":FFT:WINDow" on page 270
NOTE The :FFT:OFFSet command is equivalent to the :FFT:REFerence command.


<a id="fft-range"></a>
### `:FFT:RANGe`

Guide page: 264.

#### Guide page 264

264 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
15 :FFT Commands
 
:FFT:RANGe
 (see page 786)
Command Syntax :FFT:RANGe <range>
<range> ::= the full-scale vertical axis value in NR3 format.
The :FFT:RANGe command defines the full-scale vertical axis for the FFT function.
Query Syntax :FFT:RANGe?
The :FFT:RANGe? query returns the current full-scale range value for the FFT 
function.
Return Format <range><NL>
<range> ::= the full-scale vertical axis value in NR3 format.
See Also ??":FFT:CENTer" on page 261
??":FFT:DISPlay" on page 262
??":FFT:OFFSet" on page 263
??":FFT:REFerence" on page 265
??":FFT:SCALe" on page 266
??":FFT:SOURce1" on page 267
??":FFT:SPAN" on page 268
??":FFT:VTYPe" on page 269
??":FFT:WINDow" on page 270


<a id="fft-reference"></a>
### `:FFT:REFerence`

Guide page: 265.

#### Guide page 265

:FFT Commands 15
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 265
 
:FFT:REFerence
 (see page 786)
Command Syntax :FFT:REFerence <level>
<level> ::= the current reference level in NR3 format.
The :FFT:REFerence command specifies the FFT vertical value represented at 
center screen.
If you set the reference level to a value outside of the legal range, the level is 
automatically set to the nearest legal value.
Query Syntax :FFT:REFerence?
The :FFT:REFerence? query returns the current reference level value for the FFT 
function.
Return Format <level><NL>
<level> ::= the current reference level in NR3 format.
See Also ??":FFT:CENTer" on page 261
??":FFT:DISPlay" on page 262
??":FFT:OFFSet" on page 263
??":FFT:RANGe" on page 264
??":FFT:SCALe" on page 266
??":FFT:SOURce1" on page 267
??":FFT:SPAN" on page 268
??":FFT:VTYPe" on page 269
??":FFT:WINDow" on page 270
NOTE The :FFT:REFerence command is equivalent to the :FFT:OFFSet command.


<a id="fft-scale"></a>
### `:FFT:SCALe`

Guide page: 266.

#### Guide page 266

266 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
15 :FFT Commands
 
:FFT:SCALe
 (see page 786)
Command Syntax :FFT:SCALe <scale_value>[<suffix>]
<scale_value> ::= floating-point value in NR3 format.
<suffix> ::= dB
The :FFT:SCALe command sets the vertical scale, or units per division, of the FFT 
function. Legal values for the scale depend on the selected function.
Query Syntax :FFT:SCALe?
The :FFT:SCALe? query returns the current scale value for the FFT function.
Return Format <scale_value><NL>
<scale_value> ::= floating-point value in NR3 format.
See Also ??":FFT:CENTer" on page 261
??":FFT:DISPlay" on page 262
??":FFT:OFFSet" on page 263
??":FFT:RANGe" on page 264
??":FFT:REFerence" on page 265
??":FFT:SOURce1" on page 267
??":FFT:SPAN" on page 268
??":FFT:VTYPe" on page 269
??":FFT:WINDow" on page 270


<a id="fft-source1"></a>
### `:FFT:SOURce1`

Guide page: 267.

#### Guide page 267

:FFT Commands 15
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 267
 
:FFT:SOURce1
 (see page 786)
Command Syntax :FFT:SOURce1 <offset>
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) in NR1 format.
The :FFT:SOURce1 command selects the source for the FFT function.
Query Syntax :FFT:SOURce1?
The :FFT:SOURce1? query returns the current source1 for the FFT function.
Return Format <source><NL>
<source> ::= {CHAN<n>}
See Also ??":FFT:CENTer" on page 261
??":FFT:DISPlay" on page 262
??":FFT:OFFSet" on page 263
??":FFT:RANGe" on page 264
??":FFT:REFerence" on page 265
??":FFT:SCALe" on page 266
??":FFT:SPAN" on page 268
??":FFT:VTYPe" on page 269
??":FFT:WINDow" on page 270
NOTE Another shorthand notation for SOURce1 in this command/query (besides SOUR1) is SOUR.


<a id="fft-span"></a>
### `:FFT:SPAN`

Guide page: 268.

#### Guide page 268

268 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
15 :FFT Commands
 
:FFT:SPAN
 (see page 786)
Command Syntax :FFT:SPAN <span>
<span> ::= the current frequency span in NR3 format. Legal values are
1 Hz to 100 GHz.
If you set the frequency span to a value outside of the legal range, the
step size is automatically set to the nearest legal value.
The :FFT:SPAN command sets the frequency span of the display (left graticule to 
right graticule) when FFT (Fast Fourier Transform) is selected.
Query Syntax :FFT:SPAN?
The :FFT:SPAN? query returns the current frequency span in Hertz.
Return Format <span><NL>
<span> ::= the current frequency span in NR3 format. Legal values are 1
Hz to 100 GHz.
See Also ??":FFT:CENTer" on page 261
??":FFT:DISPlay" on page 262
??":FFT:OFFSet" on page 263
??":FFT:RANGe" on page 264
??":FFT:REFerence" on page 265
??":FFT:SCALe" on page 266
??":FFT:SOURce1" on page 267
??":FFT:VTYPe" on page 269
??":FFT:WINDow" on page 270
NOTE After a *RST (Reset) or :AUToscale command, the values returned by the :FFT:CENTer? and :FFT:SPAN? queries depend on the current :TIMebase:RANGe value. Once you change either 
the :FFT:CENTer or :FFT:SPAN value, they no longer track the :TIMebase:RANGe value.


<a id="fft-vtype"></a>
### `:FFT:VTYPe`

Guide page: 269.

#### Guide page 269

:FFT Commands 15
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 269
 
:FFT:VTYPe
 (see page 786)
Command Syntax :FFT:VTYPe <units>
<units> ::= {DECibel | VRMS}
The :FFT:VTYPe command specifies FFT vertical units as DECibel or VRMS.
Query Syntax :FFT:VTYPe?
The :FFT:VTYPe? query returns the current FFT vertical units.
Return Format <units><NL>
<units> ::= {DEC | VRMS}
See Also ??":FFT:CENTer" on page 261
??":FFT:DISPlay" on page 262
??":FFT:OFFSet" on page 263
??":FFT:RANGe" on page 264
??":FFT:REFerence" on page 265
??":FFT:SCALe" on page 266
??":FFT:SOURce1" on page 267
??":FFT:SPAN" on page 268
??":FFT:WINDow" on page 270


<a id="fft-window"></a>
### `:FFT:WINDow`

Guide page: 270.

#### Guide page 270

270 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
15 :FFT Commands
 
:FFT:WINDow
 (see page 786)
Command Syntax :FFT:WINDow <window>
<window> ::= {RECTangular | HANNing | FLATtop | BHARris}
The :FFT:WINDow command allows the selection of four different windowing 
transforms or operations for the FFT (Fast Fourier Transform) function.
The FFT operation assumes that the time record repeats. Unless an integral 
number of sampled waveform cycles exist in the record, a discontinuity is created 
between the end of one record and the beginning of the next. This discontinuity 
introduces additional frequency components about the peaks into the spectrum. 
This is referred to as leakage. To minimize leakage, windows that approach zero 
smoothly at the start and end of the record are employed as filters to the FFTs. 
Each window is useful for certain classes of input signals.
??RECTangular ??useful for transient signals, and signals where there are an 
integral number of cycles in the time record.
??HANNing ??useful for frequency resolution and general purpose use. It is good 
for resolving two frequencies that are close together, or for making frequency 
measurements. This is the default window.
??FLATtop ??best for making accurate amplitude measurements of frequency 
peaks.
??BHARris (Blackman-Harris) ??reduces time resolution compared to the 
rectangular window, but it improves the capacity to detect smaller impulses 
due to lower secondary lobes (provides minimal spectral leakage).
Query Syntax :FFT:WINDow?
The :FFT:WINDow? query returns the value of the window selected for the FFT 
function.
Return Format <window><NL>
<window> ::= {RECT | HANN | FLAT | BHAR}
See Also ??":FFT:CENTer" on page 261
??":FFT:DISPlay" on page 262
??":FFT:OFFSet" on page 263
??":FFT:RANGe" on page 264
??":FFT:REFerence" on page 265
??":FFT:SCALe" on page 266
??":FFT:SOURce1" on page 267
??":FFT:SPAN" on page 268

#### Guide page 271

:FFT Commands 15
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 271
 
??":FFT:VTYPe" on page 269

#### Guide page 272

272 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
15 :FFT Commands

#### Guide page 273

273
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
16 :FRANalysis Commands
Control oscilloscope functions associated with the Frequency Response Analysis 
(FRA) feature, which is available in G-suffix oscilloscope models (that have a 
built-in waveform generator). See "Introduction to :FRANalysis Commands" on 
page 274.
Table 61 :FRANalysis Commands Summary
Command Query Options and Query Returns
n/a :FRANalysis:DATA? 
(see page 275)
<binary_block> ::= 
comma-separated data with 
newlines at the end of each row
:FRANalysis:ENABle 
{{0 | OFF} | {1 | 
ON}} (see page 276)
:FRANalysis:ENABle? 
(see page 276)
{0 | 1}
:FRANalysis:FREQuency
:MODE <setting> (see 
page 277)
:FRANalysis:FREQuency
:MODE? (see page 277)
<setting> ::= {SWEep | SINGle}
:FRANalysis:FREQuency
:SINGle 
<value>[suffix] (see 
page 278)
:FRANalysis:FREQuency
:SINGle? (see 
page 278)
<value> ::= between 10 Hz and 
20 MHz with a resolution of 
0.1 Hz in NR3 format
[suffix] ::= {Hz | kHz| MHz}
:FRANalysis:FREQuency
:STARt 
<value>[suffix] (see 
page 279)
:FRANalysis:FREQuency
:STARt? (see page 279)
<value> ::= between 10 Hz and 
19.99 MHz with a resolution of 
0.1 Hz in NR3 format
[suffix] ::= {Hz | kHz| MHz}
:FRANalysis:FREQuency
:STOP <value>[suffix] 
(see page 280)
:FRANalysis:FREQuency
:STOP? (see page 280)
<value> ::= between 10.1 Hz and 
20 MHz with a resolution of 
0.1 Hz in NR3 format
[suffix] ::= {Hz | kHz| MHz}
:FRANalysis:RUN (see 
page 281)
n/a n/a

#### Guide page 274

274 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
16 :FRANalysis Commands
 Introduction to
:FRANalysis
Commands
The FRANalysis subsystem controls the Frequency Response Analysis feature in 
the oscilloscope.
The Frequency Response Analysis (FRA) feature controls the built-in waveform 
generator to sweep a sine wave across a range of frequencies while measuring the 
input to and output from a device under test (DUT). At each frequency, gain (A) 
and phase are measured and plotted on a frequency response chart.
Reporting the Setup
Use :FRANalysis? to query setup information for the FRANalysis subsystem.
Return Format
The following is a sample response from the :FRANalysis? query. In this case, the 
query was issued following a *RST command.
:FRAN:SOUR:INP CHAN1;OUTP CHAN2;:FRAN:FREQ:STAR +100E+00;
STOP +20.000000E+06;:FRAN:WGEN:VOLT +200.0E-03;LOAD FIFT
:FRANalysis:SOURce:IN
Put <source> (see 
page 282)
:FRANalysis:SOURce:IN
Put? (see page 282)
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) 
in NR1 format
:FRANalysis:SOURce:OU
TPut <source> (see 
page 283)
:FRANalysis:SOURce:OU
TPut? (see page 283)
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) 
in NR1 format
:FRANalysis:SWEep:POI
Nts <pts> (see 
page 284)
:FRANalysis:SWEep:POI
Nts? (see page 284)
<pts> ::= number of points from 1 
to 1000 in NR1 format
:FRANalysis:TRACe 
<selection> (see 
page 285)
:FRANalysis:TRACe? 
(see page 285)
<selection> ::= {NONE | ALL | 
GAIN | PHASe}[,{GAIN | PHASe}]
:FRANalysis:WGEN:LOAD 
<impedance> (see 
page 286)
:FRANalysis:WGEN:LOAD
? (see page 286)
<impedance> ::= {ONEMeg | FIFTy}
:FRANalysis:WGEN:VOLT
age <amplitude> (see 
page 287)
:FRANalysis:WGEN:VOLT
age? (see page 287)
<amplitude> ::= amplitude in 
volts in NR3 format
Table 61 :FRANalysis Commands Summary (continued)
Command Query Options and Query Returns


<a id="franalysis-data"></a>
### `:FRANalysis:DATA`

Guide page: 275.

#### Guide page 275

:FRANalysis Commands 16
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 275
 
:FRANalysis:DATA
 (see page 786)
Query Syntax :FRANalysis:DATA?
The :FRANalysis:DATA? query returns the frequency response analysis data.
The data is returned in four comma-separated columns of data for each step in the 
sweep: Frequency (Hz), Amplitude (Vpp), Gain (dB), and Phase (簞).
Return Format <binary_block><NL>
<binary_block> ::= comma-separated data with newlines at the end of each
row
See Also ??":FRANalysis:ENABle" on page 276
??":FRANalysis:FREQuency:STARt" on page 279
??":FRANalysis:FREQuency:STOP" on page 280
??":FRANalysis:RUN" on page 281
??":FRANalysis:SOURce:INPut" on page 282
??":FRANalysis:SOURce:OUTPut" on page 283
??":FRANalysis:TRACe" on page 285
??":FRANalysis:WGEN:LOAD" on page 286
??":FRANalysis:WGEN:VOLTage" on page 287


<a id="franalysis-enable"></a>
### `:FRANalysis:ENABle`

Guide page: 276.

#### Guide page 276

276 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
16 :FRANalysis Commands
 
:FRANalysis:ENABle
 (see page 786)
Command Syntax :FRANalysis:ENABle <setting>
<setting> ::= {{0 | OFF} | {1 | ON}}
The :FRANalysis:ENABle command turns the Frequency Response Analysis (FRA) 
feature on or off.
Query Syntax :FRANalysis:ENABle?
The :FRANalysis:ENABle? query returns a flag indicating whether the Frequency 
Response Analysis (FRA) feature is on or off.
Return Format <setting><NL>
<setting> ::= {0 | 1}
See Also ??":FRANalysis:DATA" on page 275
??":FRANalysis:FREQuency:STARt" on page 279
??":FRANalysis:FREQuency:STOP" on page 280
??":FRANalysis:RUN" on page 281
??":FRANalysis:SOURce:INPut" on page 282
??":FRANalysis:SOURce:OUTPut" on page 283
??":FRANalysis:WGEN:LOAD" on page 286
??":FRANalysis:WGEN:VOLTage" on page 287


<a id="franalysis-frequency-mode"></a>
### `:FRANalysis:FREQuency:MODE`

Guide page: 277.

#### Guide page 277

:FRANalysis Commands 16
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 277
 
:FRANalysis:FREQuency:MODE
 (see page 786)
Command Syntax :FRANalysis:FREQuency:MODE <setting>
<setting> ::= {SWEep | SINGle}
The :FRANalysis:FREQuency:MODE command lets you select between the normal 
swept frequency response analysis or analysis at a single frequency, which can be 
useful when debugging.
Query Syntax :FRANalysis:FREQuency:MODE?
The :FRANalysis:FREQuency:MODE? query returns the frequency mode setting.
Return Format <setting><NL>
<setting> ::= {SWEep | SINGle}
See Also ??":FRANalysis:RUN" on page 281
??":FRANalysis:FREQuency:SINGle" on page 278
??":FRANalysis:FREQuency:STARt" on page 279
??":FRANalysis:FREQuency:STOP" on page 280
??":FRANalysis:SWEep:POINts" on page 284
NOTE The SINGle mode is available through the remote programming interface only and is not available when using the front panel graphical user interface (GUI).


<a id="franalysis-frequency-single"></a>
### `:FRANalysis:FREQuency:SINGle`

Guide page: 278.

#### Guide page 278

278 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
16 :FRANalysis Commands
 
:FRANalysis:FREQuency:SINGle
 (see page 786)
Command Syntax :FRANalysis:FREQuency:SINGle <value>[suffix]
<value> ::= between 10 Hz and 20 MHz with a resolution of 0.1 Hz
in NR3 format
[suffix] ::= {Hz | kHz| MHz}
The :FRANalysis:FREQuency:SINGle command command sets the single frequency 
value.
Query Syntax :FRANalysis:FREQuency:SINGle?
The :FRANalysis:FREQuency:SINGle? query returns the single frequency setting.
Return Format <value><NL>
See Also ??":FRANalysis:DATA" on page 275
??":FRANalysis:ENABle" on page 276
??":FRANalysis:SWEep:POINts" on page 284
??":FRANalysis:FREQuency:MODE" on page 277
??":FRANalysis:RUN" on page 281
??":FRANalysis:SOURce:INPut" on page 282
??":FRANalysis:SOURce:OUTPut" on page 283
??":FRANalysis:WGEN:LOAD" on page 286
??":FRANalysis:WGEN:VOLTage" on page 287
NOTE The SINGle mode is available through the remote programming interface only and is not available when using the front panel graphical user interface (GUI).


<a id="franalysis-frequency-start"></a>
### `:FRANalysis:FREQuency:STARt`

Guide page: 279.

#### Guide page 279

:FRANalysis Commands 16
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 279
 
:FRANalysis:FREQuency:STARt
 (see page 786)
Command Syntax :FRANalysis:FREQuency:STARt <value>[suffix]
<value> ::= between 10 Hz and 19.99 MHz with a resolution of 0.1 Hz
in NR3 format
[suffix] ::= {Hz | kHz| MHz}
The :FRANalysis:FREQuency:STARt command command sets the frequency sweep 
start value.
Query Syntax :FRANalysis:FREQuency:STARt?
The :FRANalysis:FREQuency:STARt? query returns the frequency sweep start 
setting.
Return Format <value><NL>
See Also ??":FRANalysis:DATA" on page 275
??":FRANalysis:ENABle" on page 276
??":FRANalysis:FREQuency:STOP" on page 280
??":FRANalysis:SWEep:POINts" on page 284
??":FRANalysis:FREQuency:MODE" on page 277
??":FRANalysis:RUN" on page 281
??":FRANalysis:SOURce:INPut" on page 282
??":FRANalysis:SOURce:OUTPut" on page 283
??":FRANalysis:WGEN:LOAD" on page 286
??":FRANalysis:WGEN:VOLTage" on page 287


<a id="franalysis-frequency-stop"></a>
### `:FRANalysis:FREQuency:STOP`

Guide page: 280.

#### Guide page 280

280 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
16 :FRANalysis Commands
 
:FRANalysis:FREQuency:STOP
 (see page 786)
Command Syntax :FRANalysis:FREQuency:STOP <value>[suffix]
<value> ::= between 10.1 Hz and 20 MHz with a resolution of 0.1 Hz
in NR3 format
[suffix] ::= {Hz | kHz| MHz}
The :FRANalysis:FREQuency:STOP command sets the frequency sweep stop value.
Query Syntax :FRANalysis:FREQuency:STOP?
The :FRANalysis:FREQuency:STOP? query returns the frequency sweep stop 
setting.
Return Format <value><NL>
See Also ??":FRANalysis:DATA" on page 275
??":FRANalysis:ENABle" on page 276
??":FRANalysis:FREQuency:STARt" on page 279
??":FRANalysis:SWEep:POINts" on page 284
??":FRANalysis:FREQuency:MODE" on page 277
??":FRANalysis:RUN" on page 281
??":FRANalysis:SOURce:INPut" on page 282
??":FRANalysis:SOURce:OUTPut" on page 283
??":FRANalysis:WGEN:LOAD" on page 286
??":FRANalysis:WGEN:VOLTage" on page 287


<a id="franalysis-run"></a>
### `:FRANalysis:RUN`

Guide page: 281.

#### Guide page 281

:FRANalysis Commands 16
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 281
 
:FRANalysis:RUN
 (see page 786)
Command Syntax :FRANalysis:RUN
The :FRANalysis:RUN command performs the Frequency Response Analysis. This 
analysis controls the built-in waveform generator to sweep a sine wave across a 
range of frequencies while measuring the input to and output from a device under 
test (DUT). At each frequency, gain (A) and phase are measured and plotted on a 
Bode frequency response chart.
The :FRANalysis:APPLy command is a valid compatible alias for the 
:FRANalysis:RUN command.
When the frequency response analysis completes, you can use the 
:FRANalysis:DATA? query to get four comma-separated columns of data for each 
step in the sweep: Frequency (Hz), Amplitude (Vpp), Gain (dB), and Phase (簞).
It takes some time for the frequency sweep analysis to complete. You can query bit 
0 of the Standard Event Status Register (*ESR?) to find out when the analysis is 
complete.
See Also ??":FRANalysis:DATA" on page 275
??":FRANalysis:ENABle" on page 276
??":FRANalysis:FREQuency:MODE" on page 277
??":FRANalysis:FREQuency:SINGle" on page 278
??":FRANalysis:FREQuency:STARt" on page 279
??":FRANalysis:FREQuency:STOP" on page 280
??":FRANalysis:SOURce:INPut" on page 282
??":FRANalysis:SOURce:OUTPut" on page 283
??":FRANalysis:TRACe" on page 285
??":FRANalysis:WGEN:LOAD" on page 286
??":FRANalysis:WGEN:VOLTage" on page 287
??"*ESR (Standard Event Status Register)" on page 114


<a id="franalysis-source-input"></a>
### `:FRANalysis:SOURce:INPut`

Guide page: 282.

#### Guide page 282

282 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
16 :FRANalysis Commands
 
:FRANalysis:SOURce:INPut
 (see page 786)
Command Syntax :FRANalysis:SOURce:INPut <source>
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) in NR1 format
The :FRANalysis:SOURce:INPut command specifies the analog input channel that 
is probing the input voltage to the device under test (DUT) in the frequency 
response analysis.
Query Syntax :FRANalysis:SOURce:INPut?
The :FRANalysis:SOURce:INPut? query returns the currently selected channel 
probing the input voltage.
Return Format <source><NL>
<source> ::= CHAN<n>
See Also ??":FRANalysis:DATA" on page 275
??":FRANalysis:ENABle" on page 276
??":FRANalysis:FREQuency:STARt" on page 279
??":FRANalysis:FREQuency:STOP" on page 280
??":FRANalysis:RUN" on page 281
??":FRANalysis:SOURce:OUTPut" on page 283
??":FRANalysis:WGEN:LOAD" on page 286
??":FRANalysis:WGEN:VOLTage" on page 287


<a id="franalysis-source-output"></a>
### `:FRANalysis:SOURce:OUTPut`

Guide page: 283.

#### Guide page 283

:FRANalysis Commands 16
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 283
 
:FRANalysis:SOURce:OUTPut
 (see page 786)
Command Syntax :FRANalysis:SOURce:OUTPut <source>
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) in NR1 format
The :FRANalysis:SOURce:OUTPut command specifies the analog input channel 
that is probing the output voltage from the device under test (DUT) in the 
frequency response analysis.
Query Syntax :FRANalysis:SOURce:OUTPut?
The :FRANalysis:SOURce:OUTPut? query returns the currently selected channel 
probing the output voltage.
Return Format <source><NL>
<source> ::= CHAN<n>
See Also ??":FRANalysis:DATA" on page 275
??":FRANalysis:ENABle" on page 276
??":FRANalysis:FREQuency:STARt" on page 279
??":FRANalysis:FREQuency:STOP" on page 280
??":FRANalysis:RUN" on page 281
??":FRANalysis:SOURce:INPut" on page 282
??":FRANalysis:WGEN:LOAD" on page 286
??":FRANalysis:WGEN:VOLTage" on page 287


<a id="franalysis-sweep-points"></a>
### `:FRANalysis:SWEep:POINts`

Guide page: 284.

#### Guide page 284

284 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
16 :FRANalysis Commands
 
:FRANalysis:SWEep:POINts
 (see page 786)
Command Syntax :FRANalysis:SWEep:POINts <pts>
<pts> ::= number of points from 1 to 1000 in NR1 format
The :FRANalysis:SWEep:POINts command specifies the total number of points in 
the frequency response analysis.
Query Syntax :FRANalysis:SWEep:POINts?
The :FRANalysis:SWEep:POINts? query returns the number of points setting.
Return Format <pts><NL>
See Also ??":FRANalysis:FREQuency:STARt" on page 279
??":FRANalysis:FREQuency:STOP" on page 280


<a id="franalysis-trace"></a>
### `:FRANalysis:TRACe`

Guide page: 285.

#### Guide page 285

:FRANalysis Commands 16
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 285
 
:FRANalysis:TRACe
 (see page 786)
Command Syntax :FRANalysis:TRACe <selection>
<selection> ::= {NONE | ALL | GAIN | PHASe}[,{GAIN | PHASe}]
The :FRANalysis:TRACe command specifies whether to include gain, phase, both 
gain and phase, or neither in the frequency response analysis results.
Query Syntax :FRANalysis:TRACe?
The :FRANalysis:TRACe? query returns a comma-separated list of the types of 
data that are currently included in the frequency response analysis results, or 
"NONE" if neither gain nor phase data is included.
Return Format <selection_list><NL>
<selection_list> ::= {"NONE" | "GAIN" | "PHASe" | "GAIN,PHASe"}
See Also ??":FRANalysis:RUN" on page 281
??":FRANalysis:DATA" on page 275
NOTE This command affects the oscilloscope's front panel graphical user interface (plot and table) as well as when saving analysis data.


<a id="franalysis-wgen-load"></a>
### `:FRANalysis:WGEN:LOAD`

Guide page: 286.

#### Guide page 286

286 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
16 :FRANalysis Commands
 
:FRANalysis:WGEN:LOAD
 (see page 786)
Command Syntax :FRANalysis:WGEN:LOAD <impedance>
<impedance> ::= {ONEMeg | FIFTy}
The :FRANalysis:WGEN:LOAD command selects the expected output load 
impedance.
The output impedance of the Gen Out BNC is fixed at 50 ohms. However, the 
output load selection lets the waveform generator display the correct amplitude 
and offset levels for the expected output load.
If the actual load impedance is different than the selected value, the displayed 
amplitude and offset levels will be incorrect.
Query Syntax :FRANalysis:WGEN:LOAD?
The :FRANalysis:WGEN:LOAD? query returns the current expected output load 
impedance.
Return Format <impedance><NL>
<impedance> ::= {ONEM | FIFT}
See Also ??":FRANalysis:DATA" on page 275
??":FRANalysis:ENABle" on page 276
??":FRANalysis:FREQuency:STARt" on page 279
??":FRANalysis:FREQuency:STOP" on page 280
??":FRANalysis:RUN" on page 281
??":FRANalysis:SOURce:INPut" on page 282
??":FRANalysis:SOURce:OUTPut" on page 283
??":FRANalysis:WGEN:VOLTage" on page 287


<a id="franalysis-wgen-voltage"></a>
### `:FRANalysis:WGEN:VOLTage`

Guide page: 287.

#### Guide page 287

:FRANalysis Commands 16
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 287
 
:FRANalysis:WGEN:VOLTage
 (see page 786)
Command Syntax :FRANalysis:WGEN:VOLTage <amplitude>
<amplitude> ::= amplitude in volts in NR3 format
The :FRANalysis:WGEN:VOLTage command specifies the waveform generator's 
output sine wave amplitude.
Use the :WGEN:VOLTage:OFFSet command to specify the offset voltage or DC 
level.
You can also specify the amplitude and offset indirectly using the 
:WGEN:VOLTage:HIGH and :WGEN:VOLTage:LOW commands. For example, an 
amplitude of 5 V and an offset of 1 V is the same as a high-level voltage of 4 V and 
a low-level voltage of -1 V.
Query Syntax :FRANalysis:WGEN:VOLTage?
The :FRANalysis:WGEN:VOLTage? query returns the currently specified waveform 
generator amplitude.
Return Format <amplitude><NL>
<amplitude> ::= amplitude in volts in NR3 format
See Also ??":FRANalysis:DATA" on page 275
??":FRANalysis:ENABle" on page 276
??":FRANalysis:FREQuency:STARt" on page 279
??":FRANalysis:FREQuency:STOP" on page 280
??":FRANalysis:SWEep:POINts" on page 284
??":FRANalysis:RUN" on page 281
??":FRANalysis:SOURce:INPut" on page 282
??":FRANalysis:SOURce:OUTPut" on page 283
??":FRANalysis:WGEN:LOAD" on page 286

#### Guide page 288

288 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
16 :FRANalysis Commands

#### Guide page 289

289
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
17 :FUNCtion Commands
Control functions in the measurement/storage module. See "Introduction to 
:FUNCtion Commands" on page 291.
Table 62 :FUNCtion Commands Summary
Command Query Options and Query Returns
:FUNCtion:DISPlay {{0 
| OFF} | {1 | ON}} 
(see page 292)
:FUNCtion:DISPlay? 
(see page 292)
{0 | 1}
:FUNCtion[:FFT]:CENTe
r <frequency> (see 
page 293)
:FUNCtion[:FFT]:CENTe
r? (see page 293)
<frequency> ::= the current 
center frequency in NR3 format. 
The range of legal values is from 
0 Hz to 25 GHz.
:FUNCtion[:FFT]:PHASe
:REFerence 
<ref_point> (see 
page 294)
:FUNCtion[:FFT]:PHASe
:REFerence? (see 
page 294)
<ref_point> ::= {TRIGger | 
DISPlay}
:FUNCtion[:FFT]:SPAN 
<span> (see page 295)
:FUNCtion[:FFT]:SPAN? 
(see page 295)
<span> ::= the current frequency 
span in NR3 format.
Legal values are 1 Hz to 100 GHz.
:FUNCtion[:FFT]:VTYPe 
<units> (see page 296)
:FUNCtion[:FFT]:VTYPe
? (see page 296)
<units> ::= {DECibel | VRMS} for 
the FFT (magnitude) operation
<units> ::= {DEGRees | RADians} 
for the FFTPhase operation
:FUNCtion[:FFT]:WINDo
w <window> (see 
page 297)
:FUNCtion[:FFT]:WINDo
w? (see page 297)
<window> ::= {RECTangular | 
HANNing | FLATtop | BHARris}
:FUNCtion:FREQuency:L
OWPass <3dB_freq> 
(see page 298)
:FUNCtion:FREQuency:L
OWPass? (see page 298)
<3dB_freq> ::= 3dB cutoff 
frequency value in NR3 format
:FUNCtion:GOFT:OPERat
ion <operation> (see 
page 299)
:FUNCtion:GOFT:OPERat
ion? (see page 299)
<operation> ::= {ADD | SUBTract | 
MULTiply}

#### Guide page 290

290 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands
 
:FUNCtion:GOFT:SOURce
1 <source> (see 
page 300)
:FUNCtion:GOFT:SOURce
1? (see page 300)
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) 
in NR1 format
:FUNCtion:GOFT:SOURce
2 <source> (see 
page 301)
:FUNCtion:GOFT:SOURce
2? (see page 301)
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) 
in NR1 format
:FUNCtion:OFFSet 
<offset> (see 
page 302)
:FUNCtion:OFFSet? 
(see page 302)
<offset> ::= the value at center 
screen in NR3 format. 
The range of legal values is 
+/-10 times the current 
sensitivity of the selected 
function.
:FUNCtion:OPERation 
<operation> (see 
page 303)
:FUNCtion:OPERation? 
(see page 303)
<operation> ::= {ADD | SUBTract | 
MULTiply | DIVide | FFT | 
FFTPhase | LOWPass}
:FUNCtion:RANGe 
<range> (see page 305)
:FUNCtion:RANGe? (see 
page 305)
<range> ::= the full-scale 
vertical axis value in NR3 
format.
The range for ADD, SUBT, MULT is 
8E-6 to 800E+3.
The range for the FFT function is 
8 to 800 dBV.
:FUNCtion:REFerence 
<level> (see page 306)
:FUNCtion:REFerence? 
(see page 306)
<level> ::= the value at center 
screen in NR3 format. 
The range of legal values is 
+/-10 times the current 
sensitivity of the selected 
function.
:FUNCtion:SCALe 
<scale 
value>[<suffix>] (see 
page 307)
:FUNCtion:SCALe? (see 
page 307)
<scale value> ::= integer in NR1 
format
<suffix> ::= {V | dB}
:FUNCtion:SOURce1 
<source> (see 
page 308)
:FUNCtion:SOURce1? 
(see page 308)
<source> ::= {CHANnel<n> | GOFT}
<n> ::= 1 to (# analog channels) 
in NR1 format
GOFT is only for FFT operation.
:FUNCtion:SOURce2 
<source> (see 
page 309)
:FUNCtion:SOURce2? 
(see page 309)
<source> ::= {CHANnel<n> | NONE}
<n> ::= 1 to (# analog channels) 
in NR1 format, depending on 
SOURce1 selection
Table 62 :FUNCtion Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 291

:FUNCtion Commands 17
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 291
 
Introduction to
:FUNCtion
Commands
The FUNCtion subsystem controls the math functions in the oscilloscope. Add, 
subtract, multiply, and FFT (Fast Fourier Transform) operations are available. 
These math operations only use the analog (vertical) channels.
The SOURce1, DISPlay, RANGe, and OFFSet commands apply to any function.
The SPAN, CENTer, VTYPe, and WINDow commands are only useful for FFT 
functions. When FFT is selected, the horizontal cursors change from time to 
frequency (Hz), and the vertical cursors change from volts to decibel (dB).
Reporting the Setup
Use :FUNCtion? to query setup information for the FUNCtion subsystem.
Return Format
The following is a sample response from the :FUNCtion? queries. In this case, the 
query was issued following a *RST command.
:FUNC:OPER ADD;DISP 0;SOUR1 CHAN1;SOUR2 CHAN2;RANG +8.00E+00;OFFS
+0.0E+00;:FUNC:GOFT:OPER ADD;SOUR1 CHAN1;SOUR2 CHAN2


<a id="function-display"></a>
### `:FUNCtion:DISPlay`

Guide page: 292.

#### Guide page 292

292 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands
 
:FUNCtion:DISPlay
 (see page 786)
Command Syntax :FUNCtion:DISPlay <display>
<display> ::= {{1 | ON} | {0 | OFF}}
The :FUNCtion:DISPlay command turns the display of the function on or off. When 
ON is selected, the function performs as specified using the other FUNCtion 
commands. When OFF is selected, function is neither calculated nor displayed.
Query Syntax :FUNCtion:DISPlay?
The :FUNCtion:DISPlay? query returns whether the function display is on or off.
Return Format <display><NL>
<display> ::= {1 | 0}
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":VIEW" on page 165
??":BLANk" on page 142
??":STATus" on page 162


<a id="function-fft-center"></a>
### `:FUNCtion[:FFT]:CENTer`

Guide page: 293.

#### Guide page 293

:FUNCtion Commands 17
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 293
 
:FUNCtion[:FFT]:CENTer
 (see page 786)
Command Syntax :FUNCtion[:FFT]:CENTer <frequency>
<frequency> ::= the current center frequency in NR3 format. The range
of legal values is from 0 Hz to 25 GHz.
The :FUNCtion[:FFT]:CENTer command sets the center frequency when FFT (Fast 
Fourier Transform) is selected.
Query Syntax :FUNCtion[:FFT]:CENTer?
The :FUNCtion[:FFT]:CENTer? query returns the current center frequency in Hertz.
Return Format <frequency><NL>
<frequency> ::= the current center frequency in NR3 format. The range
of legal values is from 0 Hz to 25 GHz.
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion[:FFT]:SPAN" on page 295
??":TIMebase:RANGe" on page 565
??":TIMebase:SCALe" on page 567
NOTE After a *RST (Reset) or :AUToscale command, the values returned by the :FUNCtion[:FFT]:CENTer? and :FUNCtion:SPAN? queries depend on the current 
:TIMebase:RANGe value. Once you change either the :FUNCtion[:FFT]:CENTer or 
:FUNCtion:SPAN value, they no longer track the :TIMebase:RANGe value.


<a id="function-fft-phase-reference"></a>
### `:FUNCtion[:FFT]:PHASe:REFerence`

Guide page: 294.

#### Guide page 294

294 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands
 
:FUNCtion[:FFT]:PHASe:REFerence
 (see page 786)
Command Syntax :FUNCtion[:FFT]:PHASe:REFerence <ref_point>
<ref_point> ::= {TRIGger | DISPlay}
The :FUNCtion[:FFT]:PHASe:REFerence command sets the reference point for 
calculating the FFT Phase function to either the trigger point or beginning of the 
displayed waveform.
Query Syntax :FUNCtion[:FFT]:PHASe:REFerence?
The :FUNCtion[:FFT]:PHASe:REFerence? query returns the selected reference 
point.
Return Format <ref_point><NL>
<ref_point> ::= {TRIGger | DISPlay}
See Also ??":FUNCtion:OPERation" on page 303
??"Introduction to :FUNCtion Commands" on page 291


<a id="function-fft-span"></a>
### `:FUNCtion[:FFT]:SPAN`

Guide page: 295.

#### Guide page 295

:FUNCtion Commands 17
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 295
 
:FUNCtion[:FFT]:SPAN
 (see page 786)
Command Syntax :FUNCtion[:FFT]:SPAN <span>
<span> ::= the current frequency span in NR3 format. Legal values are
1 Hz to 100 GHz.
If you set the frequency span to a value outside of the legal range, the
step size is automatically set to the nearest legal value.
The :FUNCtion[:FFT]:SPAN command sets the frequency span of the display (left 
graticule to right graticule) when FFT (Fast Fourier Transform) is selected.
Query Syntax :FUNCtion[:FFT]:SPAN?
The :FUNCtion[:FFT]:SPAN? query returns the current frequency span in Hertz.
Return Format <span><NL>
<span> ::= the current frequency span in NR3 format. Legal values are 1
Hz to 100 GHz.
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion[:FFT]:CENTer" on page 293
??":TIMebase:RANGe" on page 565
??":TIMebase:SCALe" on page 567
NOTE After a *RST (Reset) or :AUToscale command, the values returned by the :FUNCtion[:FFT]:CENTer? and :FUNCtion:SPAN? queries depend on the current 
:TIMebase:RANGe value. Once you change either the :FUNCtion[:FFT]:CENTer or 
:FUNCtion:SPAN value, they no longer track the :TIMebase:RANGe value.


<a id="function-fft-vtype"></a>
### `:FUNCtion[:FFT]:VTYPe`

Guide page: 296.

#### Guide page 296

296 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands
 
:FUNCtion[:FFT]:VTYPe
 (see page 786)
Command Syntax :FUNCtion[:FFT]:VTYPe <units>
<units> ::= {DECibel | VRMS} for the FFT (magnitude) operation
<units> ::= {DEGRees | RADians} for the FFTPhase operation
The :FUNCtion[:FFT]:VTYPe command specifies FFT vertical units.
Query Syntax :FUNCtion[:FFT]:VTYPe?
The :FUNCtion[:FFT]:VTYPe? query returns the current FFT vertical units.
Return Format <units><NL>
<units> ::= {DEC | VRMS} for the FFT (magnitude) operation
<units> ::= {DEGR | RAD} for the FFTPhase operation
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:OPERation" on page 303


<a id="function-fft-window"></a>
### `:FUNCtion[:FFT]:WINDow`

Guide page: 297.

#### Guide page 297

:FUNCtion Commands 17
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 297
 
:FUNCtion[:FFT]:WINDow
 (see page 786)
Command Syntax :FUNCtion[:FFT]:WINDow <window>
<window> ::= {RECTangular | HANNing | FLATtop | BHARris}
The :FUNCtion[:FFT]:WINDow command allows the selection of four different 
windowing transforms or operations for the FFT (Fast Fourier Transform) function.
The FFT operation assumes that the time record repeats. Unless an integral 
number of sampled waveform cycles exist in the record, a discontinuity is created 
between the end of one record and the beginning of the next. This discontinuity 
introduces additional frequency components about the peaks into the spectrum. 
This is referred to as leakage. To minimize leakage, windows that approach zero 
smoothly at the start and end of the record are employed as filters to the FFTs. 
Each window is useful for certain classes of input signals.
??RECTangular ??useful for transient signals, and signals where there are an 
integral number of cycles in the time record.
??HANNing ??useful for frequency resolution and general purpose use. It is good 
for resolving two frequencies that are close together, or for making frequency 
measurements. This is the default window.
??FLATtop ??best for making accurate amplitude measurements of frequency 
peaks.
??BHARris (Blackman-Harris) ??reduces time resolution compared to the 
rectangular window, but it improves the capacity to detect smaller impulses 
due to lower secondary lobes (provides minimal spectral leakage).
Query Syntax :FUNCtion[:FFT]:WINDow?
The :FUNCtion[:FFT]:WINDow? query returns the value of the window selected for 
the FFT function.
Return Format <window><NL>
<window> ::= {RECT | HANN | FLAT | BHAR}
See Also ??"Introduction to :FUNCtion Commands" on page 291


<a id="function-frequency-lowpass"></a>
### `:FUNCtion:FREQuency:LOWPass`

Guide page: 298.

#### Guide page 298

298 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands
 
:FUNCtion:FREQuency:LOWPass
 (see page 786)
Command Syntax :FUNCtion:FREQuency:LOWPass <3dB_freq>
<3dB_freq> ::= -3dB cutoff frequency value in NR3 format
The :FUNCtion:FREQuency:LOWPass command sets the low-pass filter's -3 dB 
cutoff frequency.
The low-pass filter is a 4th order Bessel-Thompson filter.
Query Syntax :FUNCtion:FREQuency:LOWPass?
The :FUNCtion:FREQuency:LOWPass query returns the low-pass filter's cutoff 
frequency.
Return Format <3dB_freq><NL>
<3dB_freq> ::= -3dB cutoff frequency value in NR3 format
See Also ??":FUNCtion:OPERation" on page 303


<a id="function-goft-operation"></a>
### `:FUNCtion:GOFT:OPERation`

Guide page: 299.

#### Guide page 299

:FUNCtion Commands 17
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 299
 
:FUNCtion:GOFT:OPERation
 (see page 786)
Command Syntax :FUNCtion:GOFT:OPERation <operation>
<operation> ::= {ADD | SUBTract | MULTiply}
The :FUNCtion:GOFT:OPERation command sets the math operation for the g(t) 
source that can be used as the input to the FFT function:
??ADD ??Source1 + source2.
??SUBTract ??Source1 - source2.
??MULTiply ??Source1 * source2.
The :FUNCtion:GOFT:SOURce1 and :FUNCtion:GOFT:SOURce2 commands are 
used to select source1 and source2.
Query Syntax :FUNCtion:GOFT:OPERation?
The :FUNCtion:GOFT:OPERation? query returns the current g(t) source operation 
setting.
Return Format <operation><NL>
<operation> ::= {ADD | SUBT | MULT}
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:GOFT:SOURce1" on page 300
??":FUNCtion:GOFT:SOURce2" on page 301
??":FUNCtion:SOURce1" on page 308


<a id="function-goft-source1"></a>
### `:FUNCtion:GOFT:SOURce1`

Guide page: 300.

#### Guide page 300

300 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands
 
:FUNCtion:GOFT:SOURce1
 (see page 786)
Command Syntax :FUNCtion:GOFT:SOURce1 <value>
<value> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) in NR1 format
The :FUNCtion:GOFT:SOURce1 command selects the first input channel for the 
g(t) source that can be used as the input to the FFT function.
Query Syntax :FUNCtion:GOFT:SOURce1?
The :FUNCtion:GOFT:SOURce1? query returns the current selection for the first 
input channel for the g(t) source.
Return Format <value><NL>
<value> ::= CHAN<n>
<n> ::= 1 to (# analog channels) in NR1 format
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:GOFT:SOURce2" on page 301
??":FUNCtion:GOFT:OPERation" on page 299


<a id="function-goft-source2"></a>
### `:FUNCtion:GOFT:SOURce2`

Guide page: 301.

#### Guide page 301

:FUNCtion Commands 17
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 301
 
:FUNCtion:GOFT:SOURce2
 (see page 786)
Command Syntax :FUNCtion:GOFT:SOURce2 <value>
<value> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) in NR1 format
The :FUNCtion:GOFT:SOURce2 command selects the second input channel for the 
g(t) source that can be used as the input to the FFT function.
Query Syntax :FUNCtion:GOFT:SOURce2?
The :FUNCtion:GOFT:SOURce2? query returns the current selection for the second 
input channel for the g(t) source.
Return Format <value><NL>
<value> ::= CHAN<n>
<n> ::= 1 to (# analog channels) in NR1 format
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:GOFT:SOURce1" on page 300
??":FUNCtion:GOFT:OPERation" on page 299


<a id="function-offset"></a>
### `:FUNCtion:OFFSet`

Guide page: 302.

#### Guide page 302

302 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands
 
:FUNCtion:OFFSet
 (see page 786)
Command Syntax :FUNCtion:OFFSet <offset>
<offset> ::= the value at center screen in NR3 format.
The :FUNCtion:OFFSet command sets the voltage or vertical value represented at 
center screen for the selected function. The range of legal values is generally 
+/-10 times the current scale of the selected function, but will vary by function. If 
you set the offset to a value outside of the legal range, the offset value is 
automatically set to the nearest legal value.
Query Syntax :FUNCtion:OFFSet?
The :FUNCtion:OFFSet? query outputs the current offset value for the selected 
function.
Return Format <offset><NL>
<offset> ::= the value at center screen in NR3 format.
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:RANGe" on page 305
??":FUNCtion:REFerence" on page 306
??":FUNCtion:SCALe" on page 307
NOTE The :FUNCtion:OFFset command is equivalent to the :FUNCtion:REFerence command.


<a id="function-operation"></a>
### `:FUNCtion:OPERation`

Guide page: 303.

#### Guide page 303

:FUNCtion Commands 17
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 303
 
:FUNCtion:OPERation
 (see page 786)
Command Syntax :FUNCtion:OPERation <operation>
<operation> ::= {ADD | SUBTract | MULTiply | DIVide | FFT
| FFTPhase | LOWPass}
The :FUNCtion:OPERation command sets the desired waveform math operation:
??ADD ??Source1 + source2.
??SUBTract ??Source1 - source2.
??MULTiply ??Source1 * source2.
??DIVide ??Source1 / source2.
??FFT (magnitude) ??Using the Fast Fourier Transform (FFT), this operation 
displays the magnitudes of the frequency content that makes up the source 
waveform. The FFT takes the digitized time record of the specified source and 
transforms it to the frequency domain.
The SPAN, CENTer, VTYPe, and WINDow commands are used for FFT 
functions. When FFT is selected, the horizontal cursors change from time to 
frequency (Hz), and the vertical cursors change from volts to decibels or 
VRMS.
??FFTPhase ??Using the Fast Fourier Transform (FFT), this operation shows the 
phase relationships of the frequency content that makes up the source 
waveform. The FFT takes the digitized time record of the specified source and 
transforms it to the frequency domain.
The SPAN, CENTer, VTYPe, and WINDow commands are used for FFT 
functions. When FFTPhase is selected, the horizontal cursors change from time 
to frequency (Hz), and the vertical cursors change from volts to degrees or 
radians.
??LOWPass ??Low pass filter ??The FREQuency:LOWPass command sets the 
-3 dB cutoff frequency.
When the operation is ADD, SUBTract, MULTiply, or DIVide, the 
:FUNCtion:SOURce1 and :FUNCtion:SOURce2 commands are used to select 
source1 and source2. For FFT, the :FUNCtion:SOURce1 command selects the 
waveform source.
Query Syntax :FUNCtion:OPERation?
The :FUNCtion:OPERation? query returns the current operation for the selected 
function.
Return Format <operation><NL>
<operation> ::= {ADD | SUBT | MULT | DIV | FFT | FFTP | LOWP}

#### Guide page 304

304 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands
 
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:SOURce1" on page 308
??":FUNCtion:SOURce2" on page 309


<a id="function-range"></a>
### `:FUNCtion:RANGe`

Guide page: 305.

#### Guide page 305

:FUNCtion Commands 17
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 305
 
:FUNCtion:RANGe
 (see page 786)
Command Syntax :FUNCtion:RANGe <range>
<range> ::= the full-scale vertical axis value in NR3 format.
The :FUNCtion:RANGe command defines the full-scale vertical axis for the 
selected function.
Query Syntax :FUNCtion:RANGe?
The :FUNCtion:RANGe? query returns the current full-scale range value for the 
selected function.
Return Format <range><NL>
<range> ::= the full-scale vertical axis value in NR3 format.
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:SCALe" on page 307


<a id="function-reference"></a>
### `:FUNCtion:REFerence`

Guide page: 306.

#### Guide page 306

306 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands
 
:FUNCtion:REFerence
 (see page 786)
Command Syntax :FUNCtion:REFerence <level>
<level> ::= the current reference level in NR3 format.
The :FUNCtion:REFerence command sets the voltage or vertical value represented 
at center screen for the selected function. The range of legal values is generally 
+/-10 times the current scale of the selected function, but will vary by function. If 
you set the reference level to a value outside of the legal range, the level is 
automatically set to the nearest legal value.
Query Syntax :FUNCtion:REFerence?
The :FUNCtion:REFerence? query outputs the current reference level value for the 
selected function.
Return Format <level><NL>
<level> ::= the current reference level in NR3 format.
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:OFFSet" on page 302
??":FUNCtion:RANGe" on page 305
??":FUNCtion:SCALe" on page 307
NOTE The FUNCtion:REFerence command is equivalent to the :FUNCtion:OFFSet command.


<a id="function-scale"></a>
### `:FUNCtion:SCALe`

Guide page: 307.

#### Guide page 307

:FUNCtion Commands 17
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 307
 
:FUNCtion:SCALe
 (see page 786)
Command Syntax :FUNCtion:SCALe <scale value>[<suffix>]
<scale value> ::= integer in NR1 format
<suffix> ::= {V | dB}
The :FUNCtion:SCALe command sets the vertical scale, or units per division, of the 
selected function. Legal values for the scale depend on the selected function.
Query Syntax :FUNCtion:SCALe?
The :FUNCtion:SCALe? query returns the current scale value for the selected 
function.
Return Format <scale value><NL>
<scale value> ::= integer in NR1 format
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:RANGe" on page 305


<a id="function-source1"></a>
### `:FUNCtion:SOURce1`

Guide page: 308.

#### Guide page 308

308 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands
 
:FUNCtion:SOURce1
 (see page 786)
Command Syntax :FUNCtion:SOURce1 <value>
<value> ::= {CHANnel<n> | GOFT}
<n> ::= 1 to (# analog channels) in NR1 format
The :FUNCtion:SOURce1 command is used for any :FUNCtion:OPERation selection 
(including the ADD, SUBTract, or MULTiply channel math operations and the FFT 
transform). This command selects the first source for channel math operations or 
the single source for the transforms.
The GOFT parameter is only available for the FFT function. It lets you specify, as 
the function input source, the addition, subtraction, or multiplication of two 
channels. When GOFT is used, the g(t) source is specified by the 
:FUNCtion:GOFT:OPERation, :FUNCtion:GOFT:SOURce1, and 
:FUNCtion:GOFT:SOURce2 commands.
Query Syntax :FUNCtion:SOURce1?
The :FUNCtion:SOURce1? query returns the current source1 for function 
operations.
Return Format <value><NL>
<value> ::= {CHAN<n> | GOFT}
<n> ::= 1 to (# analog channels) in NR1 format
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:OPERation" on page 303
??":FUNCtion:GOFT:OPERation" on page 299
??":FUNCtion:GOFT:SOURce1" on page 300
??":FUNCtion:GOFT:SOURce2" on page 301
NOTE Another shorthand notation for SOURce1 in this command/query (besides SOUR1) is SOUR.


<a id="function-source2"></a>
### `:FUNCtion:SOURce2`

Guide page: 309.

#### Guide page 309

:FUNCtion Commands 17
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 309
 
:FUNCtion:SOURce2
 (see page 786)
Command Syntax :FUNCtion:SOURce2 <value>
<value> ::= {CHANnel<n> | NONE}
<n> ::= 1 to (# analog channels) in NR1 format
The :FUNCtion:SOURce2 command specifies the second source for math 
operations that have two sources (see the :FUNCtion:OPERation command), in 
other words, ADD, SUBTract, or MULTiply. (The :FUNCtion:SOURce1 command 
specifies the first source.)
If CHANnel1 or CHANnel2 is selected for :FUNCtion:SOURce1, the SOURce2 
selection can be CHANnel1 or CHANnel2.
The :FUNCtion:SOURce2 setting is not used when the :FUNCtion:OPERation is FFT 
(Fast Fourier Transform).
Query Syntax :FUNCtion:SOURce2?
The :FUNCtion:SOURce2? query returns the currently specified second source for 
math operations.
Return Format <value><NL>
<value> ::= {CHAN<n> | NONE}
<n> ::= 1 to (# analog channels) in NR1 format
See Also ??"Introduction to :FUNCtion Commands" on page 291
??":FUNCtion:OPERation" on page 303
??":FUNCtion:SOURce1" on page 308

#### Guide page 310

310 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
17 :FUNCtion Commands

#### Guide page 311

311
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
18 :HARDcopy Commands
Set and query the selection of hardcopy device and formatting options. See 
"Introduction to :HARDcopy Commands" on page 312.
Table 63 :HARDcopy Commands Summary
Command Query Options and Query Returns
:HARDcopy:AREA <area> 
(see page 313)
:HARDcopy:AREA? (see 
page 313)
<area> ::= SCReen
:HARDcopy:APRinter 
<active_printer> (see 
page 314)
:HARDcopy:APRinter? 
(see page 314)
<active_printer> ::= {<index> | 
<name>}
<index> ::= integer index of 
printer in list
<name> ::= name of printer in 
list
:HARDcopy:FACTors {{0 
| OFF} | {1 | ON}} 
(see page 315)
:HARDcopy:FACTors? 
(see page 315)
{0 | 1}
:HARDcopy:FFEed {{0 | 
OFF} | {1 | ON}} (see 
page 316)
:HARDcopy:FFEed? (see 
page 316)
{0 | 1}
:HARDcopy:INKSaver 
{{0 | OFF} | {1 | 
ON}} (see page 317)
:HARDcopy:INKSaver? 
(see page 317)
{0 | 1}
:HARDcopy:LAYout 
<layout> (see 
page 318)
:HARDcopy:LAYout? 
(see page 318)
<layout> ::= {LANDscape | 
PORTrait}
:HARDcopy:PALette 
<palette> (see 
page 319)
:HARDcopy:PALette? 
(see page 319)
<palette> ::= {COLor | GRAYscale 
| NONE}

#### Guide page 312

312 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
18 :HARDcopy Commands
 
Introduction to
:HARDcopy
Commands
The HARDcopy subsystem provides commands to set and query the selection of 
hardcopy device and formatting options such as inclusion of instrument settings 
(FACTors) and generation of formfeed (FFEed).
:HARDC is an acceptable short form for :HARDcopy.
Reporting the Setup
Use :HARDcopy? to query setup information for the HARDcopy subsystem.
Return Format
The following is a sample response from the :HARDcopy? query. In this case, the 
query was issued following the *RST command.
:HARD:APR "";AREA SCR;FACT 0;FFE 0;INKS 1;PAL NONE;LAY PORT
n/a :HARDcopy:PRINter:LIS
T? (see page 320)
<list> ::= [<printer_spec>] ... 
[printer_spec>]
<printer_spec> ::= 
"<index>,<active>,<name>;"
<index> ::= integer index of 
printer
<active> ::= {Y | N}
<name> ::= name of printer
:HARDcopy:STARt (see 
page 321)
n/a n/a
Table 63 :HARDcopy Commands Summary (continued)
Command Query Options and Query Returns


<a id="hardcopy-area"></a>
### `:HARDcopy:AREA`

Guide page: 313.

#### Guide page 313

:HARDcopy Commands 18
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 313
 
:HARDcopy:AREA
 (see page 786)
Command Syntax :HARDcopy:AREA <area>
<area> ::= SCReen
The :HARDcopy:AREA command controls what part of the display area is printed. 
Currently, the only legal choice is SCReen.
Query Syntax :HARDcopy:AREA?
The :HARDcopy:AREA? query returns the selected display area.
Return Format <area><NL>
<area> ::= SCR
See Also ??"Introduction to :HARDcopy Commands" on page 312
??":HARDcopy:STARt" on page 321
??":HARDcopy:APRinter" on page 314
??":HARDcopy:PRINter:LIST" on page 320
??":HARDcopy:FACTors" on page 315
??":HARDcopy:FFEed" on page 316
??":HARDcopy:INKSaver" on page 317
??":HARDcopy:LAYout" on page 318
??":HARDcopy:PALette" on page 319


<a id="hardcopy-aprinter"></a>
### `:HARDcopy:APRinter`

Guide page: 314.

#### Guide page 314

314 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
18 :HARDcopy Commands
 
:HARDcopy:APRinter
 (see page 786)
Command Syntax :HARDcopy:APRinter <active_printer>
<active_printer> ::= {<index> | <name>}
<index> ::= integer index of printer in list
<name> ::= name of printer in list
The :HARDcopy:APRinter command sets the active printer.
Query Syntax :HARDcopy:APRinter?
The :HARDcopy:APRinter? query returns the name of the active printer.
Return Format <name><NL>
<name> ::= name of printer in list
See Also ??"Introduction to :HARDcopy Commands" on page 312
??":HARDcopy:PRINter:LIST" on page 320
??":HARDcopy:STARt" on page 321


<a id="hardcopy-factors"></a>
### `:HARDcopy:FACTors`

Guide page: 315.

#### Guide page 315

:HARDcopy Commands 18
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 315
 
:HARDcopy:FACTors
 (see page 786)
Command Syntax :HARDcopy:FACTors <factors>
<factors> ::= {{OFF | 0} | {ON | 1}}
The HARDcopy:FACTors command controls whether the scale factors are output 
on the hardcopy dump.
Query Syntax :HARDcopy:FACTors?
The :HARDcopy:FACTors? query returns a flag indicating whether oscilloscope 
instrument settings are output on the hardcopy.
Return Format <factors><NL>
<factors> ::= {0 | 1}
See Also ??"Introduction to :HARDcopy Commands" on page 312
??":HARDcopy:STARt" on page 321
??":HARDcopy:FFEed" on page 316
??":HARDcopy:INKSaver" on page 317
??":HARDcopy:LAYout" on page 318
??":HARDcopy:PALette" on page 319


<a id="hardcopy-ffeed"></a>
### `:HARDcopy:FFEed`

Guide page: 316.

#### Guide page 316

316 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
18 :HARDcopy Commands
 
:HARDcopy:FFEed
 (see page 786)
Command Syntax :HARDcopy:FFEed <ffeed>
<ffeed> ::= {{OFF | 0} | {ON | 1}}
The HARDcopy:FFEed command controls whether a formfeed is output between 
the screen image and factors of a hardcopy dump.
Query Syntax :HARDcopy:FFEed?
The :HARDcopy:FFEed? query returns a flag indicating whether a formfeed is 
output at the end of the hardcopy dump.
Return Format <ffeed><NL>
<ffeed> ::= {0 | 1}
See Also ??"Introduction to :HARDcopy Commands" on page 312
??":HARDcopy:STARt" on page 321
??":HARDcopy:FACTors" on page 315
??":HARDcopy:INKSaver" on page 317
??":HARDcopy:LAYout" on page 318
??":HARDcopy:PALette" on page 319


<a id="hardcopy-inksaver"></a>
### `:HARDcopy:INKSaver`

Guide page: 317.

#### Guide page 317

:HARDcopy Commands 18
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 317
 
:HARDcopy:INKSaver
 (see page 786)
Command Syntax :HARDcopy:INKSaver <value>
<value> ::= {{OFF | 0} | {ON | 1}}
The HARDcopy:INKSaver command controls whether the graticule colors are 
inverted or not.
Query Syntax :HARDcopy:INKSaver?
The :HARDcopy:INKSaver? query returns a flag indicating whether graticule colors 
are inverted or not.
Return Format <value><NL>
<value> ::= {0 | 1}
See Also ??"Introduction to :HARDcopy Commands" on page 312
??":HARDcopy:STARt" on page 321
??":HARDcopy:FACTors" on page 315
??":HARDcopy:FFEed" on page 316
??":HARDcopy:LAYout" on page 318
??":HARDcopy:PALette" on page 319


<a id="hardcopy-layout"></a>
### `:HARDcopy:LAYout`

Guide page: 318.

#### Guide page 318

318 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
18 :HARDcopy Commands
 
:HARDcopy:LAYout
 (see page 786)
Command Syntax :HARDcopy:LAYout <layout>
<layout> ::= {LANDscape | PORTrait}
The :HARDcopy:LAYout command sets the hardcopy layout mode.
Query Syntax :HARDcopy:LAYout?
The :HARDcopy:LAYout? query returns the selected hardcopy layout mode.
Return Format <layout><NL>
<layout> ::= {LAND | PORT}
See Also ??"Introduction to :HARDcopy Commands" on page 312
??":HARDcopy:STARt" on page 321
??":HARDcopy:FACTors" on page 315
??":HARDcopy:PALette" on page 319
??":HARDcopy:FFEed" on page 316
??":HARDcopy:INKSaver" on page 317


<a id="hardcopy-palette"></a>
### `:HARDcopy:PALette`

Guide page: 319.

#### Guide page 319

:HARDcopy Commands 18
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 319
 
:HARDcopy:PALette
 (see page 786)
Command Syntax :HARDcopy:PALette <palette>
<palette> ::= {COLor | GRAYscale | NONE}
The :HARDcopy:PALette command sets the hardcopy palette color.
The oscilloscope's print driver cannot print color images to color laser printers, so 
the COLor option is not available when connected to laser printers.
Query Syntax :HARDcopy:PALette?
The :HARDcopy:PALette? query returns the selected hardcopy palette color.
Return Format <palette><NL>
<palette> ::= {COL | GRAY | NONE}
See Also ??"Introduction to :HARDcopy Commands" on page 312
??":HARDcopy:STARt" on page 321
??":HARDcopy:FACTors" on page 315
??":HARDcopy:LAYout" on page 318
??":HARDcopy:FFEed" on page 316
??":HARDcopy:INKSaver" on page 317


<a id="hardcopy-printer-list"></a>
### `:HARDcopy:PRINter:LIST`

Guide page: 320.

#### Guide page 320

320 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
18 :HARDcopy Commands
 
:HARDcopy:PRINter:LIST
 (see page 786)
Query Syntax :HARDcopy:PRINter:LIST?
The :HARDcopy:PRINter:LIST? query returns a list of available printers. The list can 
be empty.
Return Format <list><NL>
<list> ::= [<printer_spec>] ... [printer_spec>]
<printer_spec> ::= "<index>,<active>,<name>;"
<index> ::= integer index of printer
<active> ::= {Y | N}
<name> ::= name of printer (for example "DESKJET 950C")
See Also ??"Introduction to :HARDcopy Commands" on page 312
??":HARDcopy:APRinter" on page 314
??":HARDcopy:STARt" on page 321


<a id="hardcopy-start"></a>
### `:HARDcopy:STARt`

Guide page: 321.

#### Guide page 321

:HARDcopy Commands 18
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 321
 
:HARDcopy:STARt
 (see page 786)
Command Syntax :HARDcopy:STARt
The :HARDcopy:STARt command starts a print job.
See Also ??"Introduction to :HARDcopy Commands" on page 312
??":HARDcopy:APRinter" on page 314
??":HARDcopy:PRINter:LIST" on page 320
??":HARDcopy:FACTors" on page 315
??":HARDcopy:FFEed" on page 316
??":HARDcopy:INKSaver" on page 317
??":HARDcopy:LAYout" on page 318
??":HARDcopy:PALette" on page 319

#### Guide page 322

322 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
18 :HARDcopy Commands

#### Guide page 323

323
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
19 :MARKer Commands
Set and query the settings of X-axis markers (X1 and X2 cursors) and the Y-axis 
markers (Y1 and Y2 cursors). See "Introduction to :MARKer Commands" on 
page 324.
Table 64 :MARKer Commands Summary
Command Query Options and Query Returns
:MARKer:MODE <mode> 
(see page 326)
:MARKer:MODE? (see 
page 326)
<mode> ::= {OFF | MEASurement | 
MANual | WAVeform}
:MARKer:X1Position 
<position>[suffix] 
(see page 327)
:MARKer:X1Position? 
(see page 327)
<position> ::= X1 cursor position 
value in NR3 format
[suffix] ::= {s | ms | us | ns | 
ps | Hz | kHz | MHz}
<return_value> ::= X1 cursor 
position value in NR3 format
:MARKer:X1Y1source 
<source> (see 
page 328)
:MARKer:X1Y1source? 
(see page 328)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | FFT | 
WMEMory<r> | EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
EXTernal available for MANUAL 
mode only
<return_value> ::= <source>
:MARKer:X2Position 
<position>[suffix] 
(see page 329)
:MARKer:X2Position? 
(see page 329)
<position> ::= X2 cursor position 
value in NR3 format
[suffix] ::= {s | ms | us | ns | 
ps | Hz | kHz | MHz}
<return_value> ::= X2 cursor 
position value in NR3 format

#### Guide page 324

324 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
19 :MARKer Commands
 
Introduction to
:MARKer
Commands
The MARKer subsystem commands set and query the settings of X-axis markers 
(X1 and X2 cursors) and the Y-axis markers (Y1 and Y2 cursors). You can set and 
query the marker mode and source, the position of the X and Y cursors, and query 
delta X and delta Y cursor values.
Reporting the Setup
Use :MARKer? to query setup information for the MARKer subsystem.
Return Format
:MARKer:X2Y2source 
<source> (see 
page 330)
:MARKer:X2Y2source? 
(see page 330)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= <source>
n/a :MARKer:XDELta? (see 
page 331)
<return_value> ::= X cursors 
delta value in NR3 format
:MARKer:XUNits <mode> 
(see page 332)
:MARKer:XUNits? (see 
page 332)
<units> ::= {SEConds | HERTz | 
DEGRees | PERCent}
:MARKer:XUNits:USE 
(see page 333)
n/a n/a
:MARKer:Y1Position 
<position>[suffix] 
(see page 334)
:MARKer:Y1Position? 
(see page 334)
<position> ::= Y1 cursor position 
value in NR3 format
[suffix] ::= {V | mV | dB}
<return_value> ::= Y1 cursor 
position value in NR3 format
:MARKer:Y2Position 
<position>[suffix] 
(see page 335)
:MARKer:Y2Position? 
(see page 335)
<position> ::= Y2 cursor position 
value in NR3 format
[suffix] ::= {V | mV | dB}
<return_value> ::= Y2 cursor 
position value in NR3 format
n/a :MARKer:YDELta? (see 
page 336)
<return_value> ::= Y cursors 
delta value in NR3 format
:MARKer:YUNits <mode> 
(see page 337)
:MARKer:YUNits? (see 
page 337)
<units> ::= {BASE | PERCent}
:MARKer:YUNits:USE 
(see page 338)
n/a n/a
Table 64 :MARKer Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 325

:MARKer Commands 19
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 325
 
The following is a sample response from the :MARKer? query. In this case, the 
query was issued following a *RST and ":MARKer:MODE MANual" command.
:MARK:X1Y1 CHAN1;X2Y2 CHAN1;MODE MAN


<a id="marker-mode"></a>
### `:MARKer:MODE`

Guide page: 326.

#### Guide page 326

326 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
19 :MARKer Commands
 
:MARKer:MODE
 (see page 786)
Command Syntax :MARKer:MODE <mode>
<mode> ::= {OFF | MEASurement | MANual | WAVeform}
The :MARKer:MODE command sets the cursors mode:
??OFF ??removes the cursor information from the display.
??MANual ??enables manual placement of the X and Y cursors.
If the front-panel cursors are off, or are set to the front-panel Hex or Binary 
mode, setting :MARKer:MODE MANual will put the cursors in the front-panel 
Normal mode.
??MEASurement ??cursors track the most recent measurement.
Setting the mode to MEASurement sets the marker sources 
(:MARKer:X1Y1source and :MARKer:X2Y2source) to the measurement source 
(:MEASure:SOURce). Setting the measurement source remotely always sets the 
marker sources.
??WAVeform ??the Y1 cursor tracks the voltage value at the X1 cursor of the 
waveform specified by the X1Y1source, and the Y2 cursor does the same for the 
X2 cursor and its X2Y2source.
Query Syntax :MARKer:MODE?
The :MARKer:MODE? query returns the current cursors mode.
Return Format <mode><NL>
<mode> ::= {OFF | MEAS | MAN | WAV}
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MEASure:SOURce" on page 373
??":MARKer:X1Position" on page 327
??":MARKer:X2Position" on page 329
??":MARKer:Y1Position" on page 334
??":MARKer:Y2Position" on page 335


<a id="marker-x1position"></a>
### `:MARKer:X1Position`

Guide page: 327.

#### Guide page 327

:MARKer Commands 19
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 327
 
:MARKer:X1Position
 (see page 786)
Command Syntax :MARKer:X1Position <position> [suffix]
<position> ::= X1 cursor position in NR3 format
<suffix> ::= {s | ms | us | ns | ps | Hz | kHz | MHz}
The :MARKer:X1Position command:
??Sets :MARKer:MODE to MANual if it is not currently set to WAVeform (see 
":MARKer:MODE" on page 326).
??Sets the X1 cursor position to the specified value.
X cursor units are set by the :MARKer:XUNits command.
Query Syntax :MARKer:X1Position?
The :MARKer:X1Position? query returns the current X1 cursor position. This is 
functionally equivalent to the obsolete :MEASure:TSTArt command/query.
Return Format <position><NL>
<position> ::= X1 cursor position in NR3 format
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:MODE" on page 326
??":MARKer:X2Position" on page 329
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MARKer:XUNits" on page 332
??":MEASure:TSTArt" on page 725
NOTE If the front-panel cursors are off, the marker position values are not defined and an error is generated. Make sure to set :MARKer:MODE to MANual or WAVeform to put the cursors in the 
front-panel Normal mode.


<a id="marker-x1y1source"></a>
### `:MARKer:X1Y1source`

Guide page: 328.

#### Guide page 328

328 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
19 :MARKer Commands
 
:MARKer:X1Y1source
 (see page 786)
Command Syntax :MARKer:X1Y1source <source>
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | WMEMory<r> | EXTernal
}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= {1 | 2}
EXTernal available for MANUAL mode only
The :MARKer:X1Y1source command sets the source for the cursors. The channel 
you specify must be enabled for cursors to be displayed. If the channel or function 
is not on, an error message is issued.
If the marker mode is not currently WAVeform (see ":MARKer:MODE" on 
page 326):
??Sending a :MARKer:X1Y1source command will put the cursors in the MANual 
mode.
??Setting the source for one pair of markers (for example, X1Y1) sets the source 
for the other (for example, X2Y2).
If the marker mode is currently WAVeform, the X1Y1 source can be set separate 
from the X2Y2 source.
If :MARKer:MODE is set to OFF or MANual, setting :MEASure:SOURce to 
CHANnel<n>, FUNCtion, MATH, or WMEMory<r> will also set 
:MARKer:X1Y1source and :MARKer:X2Y2source to this value.
Query Syntax :MARKer:X1Y1source?
The :MARKer:X1Y1source? query returns the current source for the cursors. If all 
channels are off or if :MARKer:MODE is set to OFF, the query returns NONE.
Return Format <source><NL>
<source> ::= {CHAN<n> | FUNC | FFT | WMEM<r> | EXT | NONE}
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:MODE" on page 326
??":MARKer:X2Y2source" on page 330
??":MEASure:SOURce" on page 373
NOTE MATH is an alias for FUNCtion. The query will return FUNC if the source is FUNCtion or MATH.


<a id="marker-x2position"></a>
### `:MARKer:X2Position`

Guide page: 329.

#### Guide page 329

:MARKer Commands 19
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 329
 
:MARKer:X2Position
 (see page 786)
Command Syntax :MARKer:X2Position <position> [suffix]
<position> ::= X2 cursor position in NR3 format
<suffix> ::= {s | ms | us | ns | ps | Hz | kHz | MHz}
The :MARKer:X2Position command:
??Sets :MARKer:MODE to MANual if it is not currently set to WAVeform (see 
":MARKer:MODE" on page 326).
??Sets the X2 cursor position to the specified value.
X cursor units are set by the :MARKer:XUNits command.
Query Syntax :MARKer:X2Position?
The :MARKer:X2Position? query returns current X2 cursor position. This is 
functionally equivalent to the obsolete :MEASure:TSTOp command/query.
Return Format <position><NL>
<position> ::= X2 cursor position in NR3 format
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:MODE" on page 326
??":MARKer:X1Position" on page 327
??":MARKer:X2Y2source" on page 330
??":MARKer:XUNits" on page 332
??":MEASure:TSTOp" on page 726
NOTE If the front-panel cursors are off, the marker position values are not defined and an error is generated. Make sure to set :MARKer:MODE to MANual or WAVeform to put the cursors in the 
front-panel Normal mode.


<a id="marker-x2y2source"></a>
### `:MARKer:X2Y2source`

Guide page: 330.

#### Guide page 330

330 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
19 :MARKer Commands
 
:MARKer:X2Y2source
 (see page 786)
Command Syntax :MARKer:X2Y2source <source>
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= {1 | 2}
The :MARKer:X2Y2source command sets the source for the cursors. The channel 
you specify must be enabled for cursors to be displayed. If the channel or function 
is not on, an error message is issued.
If the marker mode is not currently WAVeform (see ":MARKer:MODE" on 
page 326):
??Sending a :MARKer:X2Y2source command will put the cursors in the MANual 
mode.
??Setting the source for one pair of markers (for example, X2Y2) sets the source 
for the other (for example, X1Y1).
If the marker mode is currently WAVeform, the X2Y2 source can be set separate 
from the X1Y1 source.
If :MARKer:MODE is set to OFF or MANual, setting :MEASure:SOURce to 
CHANnel<n>, FUNCtion, MATH, or WMEMory<r> will also set 
:MARKer:X1Y1source and :MARKer:X2Y2source to this value.
Query Syntax :MARKer:X2Y2source?
The :MARKer:X2Y2source? query returns the current source for the cursors. If all 
channels are off or if :MARKer:MODE is set to OFF, the query returns NONE.
Return Format <source><NL>
<source> ::= {CHAN<n> | FUNC | WMEM<r> | NONE}
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:MODE" on page 326
??":MARKer:X1Y1source" on page 328
??":MEASure:SOURce" on page 373
NOTE MATH is an alias for FUNCtion. The query will return FUNC if the source is FUNCtion or MATH.


<a id="marker-xdelta"></a>
### `:MARKer:XDELta`

Guide page: 331.

#### Guide page 331

:MARKer Commands 19
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 331
 
:MARKer:XDELta
 (see page 786)
Query Syntax :MARKer:XDELta?
The MARKer:XDELta? query returns the value difference between the current X1 
and X2 cursor positions.
Xdelta = (Value at X2 cursor) - (Value at X1 cursor)
X cursor units are set by the :MARKer:XUNits command.
Return Format <value><NL>
<value> ::= difference value in NR3 format.
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:MODE" on page 326
??":MARKer:X1Position" on page 327
??":MARKer:X2Position" on page 329
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MARKer:XUNits" on page 332
NOTE If the front-panel cursors are off, the marker position values are not defined. Make sure to set :MARKer:MODE to MANual or WAVeform to put the cursors in the front-panel Normal mode.


<a id="marker-xunits"></a>
### `:MARKer:XUNits`

Guide page: 332.

#### Guide page 332

332 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
19 :MARKer Commands
 
:MARKer:XUNits
 (see page 786)
Command Syntax :MARKer:XUNits <units>
<units> ::= {SEConds | HERTz | DEGRees | PERCent}
The :MARKer:XUNits command sets the X cursors units:
??SEConds ??for making time measurements.
?％ERTz ??for making frequency measurements.
??DEGRees ??for making phase measurements. Use the :MARKer:XUNits:USE 
command to set the current X1 location as 0 degrees and the current X2 
location as 360 degrees.
??PERCent ??for making ratio measurements. Use the :MARKer:XUNits:USE 
command to set the current X1 location as 0 percent and the current X2 
location as 100 percent.
Changing X units affects the input and output values of the :MARKer:X1Position, 
:MARKer:X2Position, and :MARKer:XDELta commands/queries.
Query Syntax :MARKer:XUNits?
The :MARKer:XUNits? query returns the current X cursors units.
Return Format <units><NL>
<units> ::= {SEC | HERT | DEGR | PERC}
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:XUNits:USE" on page 333
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MEASure:SOURce" on page 373
??":MARKer:X1Position" on page 327
??":MARKer:X2Position" on page 329


<a id="marker-xunits-use"></a>
### `:MARKer:XUNits:USE`

Guide page: 333.

#### Guide page 333

:MARKer Commands 19
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 333
 
:MARKer:XUNits:USE
 (see page 786)
Command Syntax :MARKer:XUNits:USE
When DEGRees is selected for :MARKer:XUNits, the :MARKer:XUNits:USE 
command sets the current X1 location as 0 degrees and the current X2 location as 
360 degrees.
When PERCent is selected for :MARKer:XUNits, the :MARKer:XUNits:USE 
command sets the current X1 location as 0 percent and the current X2 location as 
100 percent.
Once the 0 and 360 degree or 0 and 100 percent locations are set, inputs to and 
outputs from the :MARKer:X1Position, :MARKer:X2Position, and :MARKer:XDELta 
commands/queries are relative to the set locations.
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:XUNits" on page 332
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MEASure:SOURce" on page 373
??":MARKer:X1Position" on page 327
??":MARKer:X2Position" on page 329
??":MARKer:XDELta" on page 331


<a id="marker-y1position"></a>
### `:MARKer:Y1Position`

Guide page: 334.

#### Guide page 334

334 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
19 :MARKer Commands
 
:MARKer:Y1Position
 (see page 786)
Command Syntax :MARKer:Y1Position <position> [suffix]
<position> ::= Y1 cursor position in NR3 format
<suffix> ::= {mV | V | dB}
If the :MARKer:MODE is not currently set to WAVeform (see ":MARKer:MODE" on 
page 326), the :MARKer:Y1Position command:
??Sets :MARKer:MODE to MANual.
??Sets the Y1 cursor position to the specified value.
Y cursor units are set by the :MARKer:YUNits command.
When the :MARKer:MODE is set to WAVeform, Y positions cannot be set.
Query Syntax :MARKer:Y1Position?
The :MARKer:Y1Position? query returns current Y1 cursor position. This is 
functionally equivalent to the obsolete :MEASure:VSTArt command/query.
Return Format <position><NL>
<position> ::= Y1 cursor position in NR3 format
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:MODE" on page 326
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MARKer:Y2Position" on page 335
??":MARKer:YUNits" on page 337
??":MEASure:VSTArt" on page 730
NOTE If the front-panel cursors are off or are set to Binary or Hex Mode, the marker position values are not defined and an error is generated. Make sure to set :MARKer:MODE to MANual or 
WAVeform to put the cursors in the front-panel Normal mode.


<a id="marker-y2position"></a>
### `:MARKer:Y2Position`

Guide page: 335.

#### Guide page 335

:MARKer Commands 19
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 335
 
:MARKer:Y2Position
 (see page 786)
Command Syntax :MARKer:Y2Position <position> [suffix]
<position> ::= Y2 cursor position in NR3 format
<suffix> ::= {mV | V | dB}
If the :MARKer:MODE is not currently set to WAVeform (see ":MARKer:MODE" on 
page 326), the :MARKer:Y1Position command:
??Sets :MARKer:MODE to MANual.
??Sets the Y2 cursor position to the specified value.
Y cursor units are set by the :MARKer:YUNits command.
When the :MARKer:MODE is set to WAVeform, Y positions cannot be set.
Query Syntax :MARKer:Y2Position?
The :MARKer:Y2Position? query returns current Y2 cursor position. This is 
functionally equivalent to the obsolete :MEASure:VSTOp command/query.
Return Format <position><NL>
<position> ::= Y2 cursor position in NR3 format
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:MODE" on page 326
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MARKer:Y1Position" on page 334
??":MARKer:YUNits" on page 337
??":MEASure:VSTOp" on page 731
NOTE If the front-panel cursors are off or are set to Binary or Hex Mode, the marker position values are not defined and an error is generated. Make sure to set :MARKer:MODE to MANual or 
WAVeform to put the cursors in the front-panel Normal mode.


<a id="marker-ydelta"></a>
### `:MARKer:YDELta`

Guide page: 336.

#### Guide page 336

336 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
19 :MARKer Commands
 
:MARKer:YDELta
 (see page 786)
Query Syntax :MARKer:YDELta?
The :MARKer:YDELta? query returns the value difference between the current Y1 
and Y2 cursor positions.
Ydelta = (Value at Y2 cursor) - (Value at Y1 cursor)
Y cursor units are set by the :MARKer:YUNits command.
Return Format <value><NL>
<value> ::= difference value in NR3 format
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:MODE" on page 326
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MARKer:Y1Position" on page 334
??":MARKer:Y2Position" on page 335
??":MARKer:YUNits" on page 337
NOTE If the front-panel cursors are off or are set to Binary or Hex Mode, the marker position values are not defined. Make sure to set :MARKer:MODE to MANual or WAVeform to put the cursors 
in the front-panel Normal mode.


<a id="marker-yunits"></a>
### `:MARKer:YUNits`

Guide page: 337.

#### Guide page 337

:MARKer Commands 19
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 337
 
:MARKer:YUNits
 (see page 786)
Command Syntax :MARKer:YUNits <units>
<units> ::= {BASE | PERCent}
The :MARKer:YUNits command sets the Y cursors units:
??BASE ??for making measurements in the units associated with the cursors 
source.
??PERCent ??for making ratio measurements. Use the :MARKer:YUNits:USE 
command to set the current Y1 location as 0 percent and the current Y2 
location as 100 percent.
Changing Y units affects the input and output values of the :MARKer:Y1Position, 
:MARKer:Y2Position, and :MARKer:YDELta commands/queries.
Query Syntax :MARKer:YUNits?
The :MARKer:YUNits? query returns the current Y cursors units.
Return Format <units><NL>
<units> ::= {BASE | PERC}
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:YUNits:USE" on page 338
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MEASure:SOURce" on page 373
??":MARKer:Y1Position" on page 334
??":MARKer:Y2Position" on page 335
??":MARKer:YDELta" on page 336


<a id="marker-yunits-use"></a>
### `:MARKer:YUNits:USE`

Guide page: 338.

#### Guide page 338

338 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
19 :MARKer Commands
 
:MARKer:YUNits:USE
 (see page 786)
Command Syntax :MARKer:YUNits:USE
When PERCent is selected for :MARKer:YUNits, the :MARKer:YUNits:USE 
command sets the current Y1 location as 0 percent and the current Y2 location as 
100 percent.
Once the 0 and 100 percent locations are set, inputs to and outputs from the 
:MARKer:Y1Position, :MARKer:Y2Position, and :MARKer:YDELta 
commands/queries are relative to the set locations.
See Also ??"Introduction to :MARKer Commands" on page 324
??":MARKer:YUNits" on page 337
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MEASure:SOURce" on page 373
??":MARKer:Y1Position" on page 334
??":MARKer:Y2Position" on page 335
??":MARKer:YDELta" on page 336

#### Guide page 339

339
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
20 :MEASure Commands
Select automatic measurements to be made and control time markers. See 
"Introduction to :MEASure Commands" on page 347.
Table 65 :MEASure Commands Summary
Command Query Options and Query Returns
:MEASure:ALL (see 
page 349)
n/a n/a
:MEASure:BRATe 
[<source>] (see 
page 350)
:MEASure:BRATe? 
[<source>] (see 
page 350)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r> | 
EXTernal}
<n> ::= 1 to (# of analog 
channels) in NR1 format
<r> ::= 1 to (# ref waveforms) in 
NR1 format
<return_value> ::= bit rate in 
Hz, NR3 format
:MEASure:CLEar (see 
page 351)
n/a n/a
:MEASure:COUNter 
[<source>] (see 
page 352)
:MEASure:COUNter? 
[<source>] (see 
page 352)
<source> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
<return_value> ::= counter 
frequency in Hertz in NR3 format

#### Guide page 340

340 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:DEFine 
DELay, <delay 
spec>[,<source>] (see 
page 353)
:MEASure:DEFine? 
DELay[,<source>] (see 
page 354)
<delay spec> ::= 
<edge_spec1>,<edge_spec2>
edge_spec1 ::= 
[<slope>]<occurrence>
edge_spec2 ::= 
[<slope>]<occurrence>
<slope> ::= {+ | -}
<occurrence> ::= integer
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
:MEASure:DEFine 
THResholds, 
<threshold 
spec>[,<source>] (see 
page 353)
:MEASure:DEFine? 
THResholds[,<source>] 
(see page 354)
<threshold spec> ::= {STANdard} | 
{<threshold mode>,<upper>, 
<middle>,<lower>}
<threshold mode> ::= {PERCent | 
ABSolute}
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | FFT | 
WMEMory<r>}
:MEASure:DELay 
[<source1>] 
[,<source2>] (see 
page 356)
:MEASure:DELay? 
[<source1>] 
[,<source2>] (see 
page 356)
<source1,2> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= 
floating-point number delay time 
in seconds in NR3 format
:MEASure:DUTYcycle 
[<source>] (see 
page 358)
:MEASure:DUTYcycle? 
[<source>] (see 
page 358)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= ratio of 
positive pulse width to period in 
NR3 format
Table 65 :MEASure Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 341

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 341
 
:MEASure:FALLtime 
[<source>] (see 
page 359)
:MEASure:FALLtime? 
[<source>] (see 
page 359)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= time in 
seconds between the lower and 
upper thresholds in NR3 format
:MEASure:FREQuency 
[<source>] (see 
page 360)
:MEASure:FREQuency? 
[<source>] (see 
page 360)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= frequency in 
Hertz in NR3 format
:MEASure:NDUTy 
[<source>] (see 
page 361)
:MEASure:NDUTy? 
[<source>] (see 
page 361)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1 to (# ref waveforms) in 
NR1 format
<return_value> ::= ratio of 
negative pulse width to period in 
NR3 format
:MEASure:NWIDth 
[<source>] (see 
page 362)
:MEASure:NWIDth? 
[<source>] (see 
page 362)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= negative 
pulse width in seconds-NR3 format
Table 65 :MEASure Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 342

342 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:OVERshoot 
[<source>] (see 
page 363)
:MEASure:OVERshoot? 
[<source>] (see 
page 363)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= the percent of 
the overshoot of the selected 
waveform in NR3 format
:MEASure:PERiod 
[<source>] (see 
page 365)
:MEASure:PERiod? 
[<source>] (see 
page 365)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= waveform 
period in seconds in NR3 format
:MEASure:PHASe 
[<source1>] 
[,<source2>] (see 
page 366)
:MEASure:PHASe? 
[<source1>] 
[,<source2>] (see 
page 366)
<source1,2> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= the phase 
angle value in degrees in NR3 
format
:MEASure:PREShoot 
[<source>] (see 
page 367)
:MEASure:PREShoot? 
[<source>] (see 
page 367)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= the percent of 
preshoot of the selected waveform 
in NR3 format
Table 65 :MEASure Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 343

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 343
 
:MEASure:PWIDth 
[<source>] (see 
page 368)
:MEASure:PWIDth? 
[<source>] (see 
page 368)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= width of 
positive pulse in seconds in NR3 
format
n/a :MEASure:RESults? 
<result_list> (see 
page 369)
<result_list> ::= 
comma-separated list of 
measurement results
:MEASure:RISetime 
[<source>] (see 
page 370)
:MEASure:RISetime? 
[<source>] (see 
page 370)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= rise time in 
seconds in NR3 format
:MEASure:SDEViation 
[<source>] (see 
page 371)
:MEASure:SDEViation? 
[<source>] (see 
page 371)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1 to (# ref waveforms) in 
NR1 format
<return_value> ::= calculated 
std deviation in NR3 format
:MEASure:SHOW {1 | 
ON} (see page 372)
:MEASure:SHOW? (see 
page 372)
{1}
:MEASure:SOURce 
<source1> 
[,<source2>] (see 
page 373)
:MEASure:SOURce? (see 
page 373)
<source1,2> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
<return_value> ::= {<source> | 
NONE}
Table 65 :MEASure Commands Summary (continued)
Command Query Options and Query Returns


<a id="measure-all"></a>
### `:MEASure:ALL`

Guide page: 349.

#### Guide page 349

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 349
 
:MEASure:ALL
 (see page 786)
Command Syntax :MEASure:ALL
This command installs a Snapshot All measurement on the screen.
See Also ??"Introduction to :MEASure Commands" on page 347


<a id="measure-brate"></a>
### `:MEASure:BRATe`

Guide page: 350.

#### Guide page 350

350 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:BRATe
 (see page 786)
Command Syntax :MEASure:BRATe [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r> | EXTernal}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1 to (# ref waveforms) in NR1 format
The :MEASure:BRATe command installs a screen measurement and starts the bit 
rate measurement. If the optional source parameter is specified, the currently 
specified source is modified.
Query Syntax :MEASure:BRATe? [<source>]
The :MEASure:BRATe? query measures all positive and negative pulse widths on 
the waveform, takes the minimum value found of either width type and inverts that 
minimum width to give a value in Hertz.
Return Format <value><NL>
<value> ::= the bit rate value in Hertz
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:FREQuency" on page 360
??":MEASure:PERiod" on page 365
NOTE This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-clear"></a>
### `:MEASure:CLEar`

Guide page: 351.

#### Guide page 351

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 351
 
:MEASure:CLEar
 (see page 786)
Command Syntax :MEASure:CLEar
This command clears all selected measurements and markers from the screen.
See Also ??"Introduction to :MEASure Commands" on page 347


<a id="measure-counter"></a>
### `:MEASure:COUNter`

Guide page: 352.

#### Guide page 352

352 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:COUNter
 (see page 786)
Command Syntax :MEASure:COUNter [<source>]
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :MEASure:COUNter command installs a screen measurement and starts a 
counter measurement. If the optional source parameter is specified, the current 
source is modified. Any channel except Math may be selected for the source.
The counter measurement counts trigger level crossings at the selected trigger 
slope and displays the results in Hz. The gate time for the measurement is 
automatically adjusted to be 100 ms or twice the current time window, whichever 
is longer, up to 1 second. The counter measurement can measure frequencies up 
to 125 MHz. The minimum frequency supported is 1/(2 X gate time).
The Y cursor shows the the edge threshold level used in the measurement.
Only one counter measurement may be displayed at a time.
Query Syntax :MEASure:COUNter? [<source>]
The :MEASure:COUNter? query measures and outputs the counter frequency of 
the specified source.
Return Format <source><NL>
<source> ::= count in Hertz in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:FREQuency" on page 360
??":MEASure:CLEar" on page 351
NOTE This command is not available if the source is MATH.
NOTE The :MEASure:COUNter? query times out if the counter measurement is installed on the front panel. Use :MEASure:CLEar to remove the front-panel measurement before executing the 
:MEASure:COUNter? query.


<a id="measure-define"></a>
### `:MEASure:DEFine`

Guide page: 353.

#### Guide page 353

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 353
 
:MEASure:DEFine
 (see page 786)
Command Syntax :MEASure:DEFine <meas_spec>[,<source>]
<meas_spec> ::= {DELay | THResholds}
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= {1 | 2}
The :MEASure:DEFine command sets up the definition for measurements by 
specifying the delta time or threshold values. Changing these values may affect 
the results of other measure commands. The table below identifies which 
measurement results that can be affected by redefining the DELay specification or 
the THResholds values. For example, changing the THResholds definition from the 
default 10%, 50%, and 90% values may change the returned measurement result.
:MEASure:DEFine
DELay Command
Syntax
:MEASure:DEFine DELay,<delay spec>[,<source>]
<delay spec> ::= <edge_spec1>,<edge_spec2>
<edge_spec1> ::= [<slope>]<occurrence>
<edge_spec2> ::= [<slope>]<occurrence>
<slope> ::= {+ | -}
MEASure Command DELay THResholds
DUTYcycle x
DELay x x
FALLtime x
FREQuency x
NWIDth x
OVERshoot x
PERiod x
PHASe x
PREShoot x
PWIDth x
RISetime x
VAVerage x
VRMS x

#### Guide page 354

354 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
<occurrence> ::= integer
This command defines the behavior of the :MEASure:DELay? query by specifying 
the start and stop edge to be used. <edge_spec1> specifies the slope and edge 
number on source1. <edge_spec2> specifies the slope and edge number on 
source2. The measurement is taken as:
delay = t(<edge_spec2>) - t(<edge_spec1>)
:MEASure:DEFine
THResholds
Command Syntax
:MEASure:DEFine THResholds,<threshold spec>[,<source>]
<threshold spec> ::= {STANdard}
| {<threshold mode>,<upper>,<middle>,<lower>}
<threshold mode> ::= {PERCent | ABSolute}
for <threshold mode> = PERCent:
<upper>, <middle>, <lower> ::= A number specifying the upper, middle,
and lower threshold percentage values
between Vbase and Vtop in NR3 format.
for <threshold mode> = ABSolute:
<upper>, <middle>, <lower> ::= A number specifying the upper, middle,
and lower threshold absolute values in
NR3 format.
??STANdard threshold specification sets the lower, middle, and upper 
measurement thresholds to 10%, 50%, and 90% values between Vbase and 
Vtop.
??Threshold mode PERCent sets the measurement thresholds to any user-defined 
percentages between 5% and 95% of values between Vbase and Vtop.
??Threshold mode ABSolute sets the measurement thresholds to absolute values. 
ABSolute thresholds are dependent on channel scaling (:CHANnel<n>:RANGe 
or ":CHANnel<n>:SCALe" on page 219:CHANnel<n>:SCALe), probe attenuation 
(:CHANnel<n>:PROBe), and probe units (:CHANnel<n>:UNITs). Always set 
these values first before setting ABSolute thresholds.
Query Syntax :MEASure:DEFine? <meas_spec>[,<source>]
<meas_spec> ::= {DELay | THResholds}
The :MEASure:DEFine? query returns the current edge specification for the delay 
measurements setup or the current specification for the thresholds setup.
Return Format for <meas_spec> = DELay:
NOTE The :MEASure:DELay command and the front-panel delay measurement use an auto-edge selection method to determine the actual edge used for the measurement. The 
:MEASure:DEFine command has no effect on these delay measurements. The edges specified 
by the :MEASure:DEFine command only define the edges used by the :MEASure:DELay? query.

#### Guide page 355

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 355
 
{ <edge_spec1> | <edge_spec2> | <edge_spec1>,<edge_spec2>} <NL>
for <meas_spec> = THResholds and <threshold mode> = PERCent:
THR,PERC,<upper>,<middle>,<lower><NL>
<upper>, <middle>, <lower> ::= A number specifying the upper, middle,
and lower threshold percentage values
between Vbase and Vtop in NR3 format.
for <meas_spec> = THResholds and <threshold mode> = ABSolute:
THR,ABS,<upper>,<middle>,<lower><NL>
<upper>, <middle>, <lower> ::= A number specifying the upper, middle,
and lower threshold voltages in NR3
format.
for <threshold spec> = STANdard:
THR,PERC,+90.0,+50.0,+10.0
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:DELay" on page 356
??":MEASure:SOURce" on page 373
??":CHANnel<n>:RANGe" on page 218
??":CHANnel<n>:SCALe" on page 219
??":CHANnel<n>:PROBe" on page 212
??":CHANnel<n>:UNITs" on page 220


<a id="measure-delay"></a>
### `:MEASure:DELay`

Guide page: 356.

#### Guide page 356

356 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:DELay
 (see page 786)
Command Syntax :MEASure:DELay [<source1>][,<source2>]
<source1>, <source2> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:DELay command places the instrument in the continuous 
measurement mode and starts a delay measurement.
The measurement is taken as:
delay = t(<edge spec 2>) - t(<edge spec 1>)
where the <edge spec> definitions are set by the :MEASure:DEFine command
Query Syntax :MEASure:DELay? [<source1>][,<source2>]
The :MEASure:DELay? query measures and returns the delay between source1 and 
source2. The delay measurement is made from the user-defined slope and edge 
count of the signal connected to source1, to the defined slope and edge count of 
the signal connected to source2. Delay measurement slope and edge parameters 
are selected using the :MEASure:DEFine command.
Also in the :MEASure:DEFine command, you can set upper, middle, and lower 
threshold values. It is the middle threshold value that is used when performing the 
delay query. The standard upper, middle, and lower measurement thresholds are 
NOTE The :MEASure:DELay command and the front-panel delay measurement differ from the :MEASure:DELay? query.
The delay command or front-panel measurement run the delay measurement in auto-edge 
select mode. In this mode, you can select the edge polarity, but the instrument will select the 
edges that will make the best possible delay measurement. The source1 edge chosen will be 
the edge that meets the polarity specified and is closest to the trigger reference point. The 
source2 edge selected will be that edge of the specified polarity that gives the first of the 
following criteria:
??The smallest positive delay value that is less than source1 period.
??The smallest negative delay that is less than source1 period.
??The smallest absolute value of delay.
The :MEASure:DELay? query will make the measurement using the edges specified by the 
:MEASure:DEFine command.

#### Guide page 357

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 357
 
90%, 50%, and 10% values between Vbase and Vtop. If you want to move the 
delay measurement point nearer to Vtop or Vbase, you must change the threshold 
values with the :MEASure:DEFine THResholds command.
Return Format <value><NL>
<value> ::= floating-point number delay time in seconds in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:DEFine" on page 353
??":MEASure:PHASe" on page 366


<a id="measure-dutycycle"></a>
### `:MEASure:DUTYcycle`

Guide page: 358.

#### Guide page 358

358 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:DUTYcycle
 (see page 786)
Command Syntax :MEASure:DUTYcycle [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r> | EXTernal}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:DUTYcycle command installs a screen measurement and starts a 
duty cycle measurement on the current :MEASure:SOURce. If the optional source 
parameter is specified, the current source is modified.
Query Syntax :MEASure:DUTYcycle? [<source>]
The :MEASure:DUTYcycle? query measures and outputs the duty cycle of the 
signal specified by the :MEASure:SOURce command. The value returned for the 
duty cycle is the ratio of the positive pulse width to the period. The positive pulse 
width and the period of the specified signal are measured, then the duty cycle is 
calculated with the following formula:
duty cycle = (+pulse width/period)*100
Return Format <value><NL>
<value> ::= ratio of positive pulse width to period in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:PERiod" on page 365
??":MEASure:PWIDth" on page 368
??":MEASure:SOURce" on page 373
Example Code ??"Example Code" on page 373
NOTE The signal must be displayed to make the measurement. This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-falltime"></a>
### `:MEASure:FALLtime`

Guide page: 359.

#### Guide page 359

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 359
 
:MEASure:FALLtime
 (see page 786)
Command Syntax :MEASure:FALLtime [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:FALLtime command installs a screen measurement and starts a 
fall-time measurement. For highest measurement accuracy, set the sweep speed 
as fast as possible, while leaving the falling edge of the waveform on the display. If 
the optional source parameter is specified, the current source is modified.
Query Syntax :MEASure:FALLtime? [<source>]
The :MEASure:FALLtime? query measures and outputs the fall time of the 
displayed falling (negative-going) edge closest to the trigger reference. The fall 
time is determined by measuring the time at the upper threshold of the falling 
edge, then measuring the time at the lower threshold of the falling edge, and 
calculating the fall time with the following formula:
fall time = time at lower threshold - time at upper threshold
Return Format <value><NL>
<value> ::= time in seconds between the lower threshold and upper
threshold in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:RISetime" on page 370
??":MEASure:SOURce" on page 373
NOTE This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-frequency"></a>
### `:MEASure:FREQuency`

Guide page: 360.

#### Guide page 360

360 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:FREQuency
 (see page 786)
Command Syntax :MEASure:FREQuency [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r> | EXTernal}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:FREQuency command installs a screen measurement and starts a 
frequency measurement. If the optional source parameter is specified, the current 
source is modified.
IF the edge on the screen closest to the trigger reference is rising:
THEN frequency = 1/(time at trailing rising edge - time at leading rising edge)
ELSE frequency = 1/(time at trailing falling edge - time at leading falling edge)
Query Syntax :MEASure:FREQuency? [<source>]
The :MEASure:FREQuency? query measures and outputs the frequency of the 
cycle on the screen closest to the trigger reference.
Return Format <source><NL>
<source> ::= frequency in Hertz in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:PERiod" on page 365
Example Code ??"Example Code" on page 373
NOTE This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-nduty"></a>
### `:MEASure:NDUTy`

Guide page: 361.

#### Guide page 361

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 361
 
:MEASure:NDUTy
 (see page 786)
Command Syntax :MEASure:NDUTy [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r> | EXTernal}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1 to (# ref waveforms) in NR1 format
The :MEASure:NDUTy command installs a screen measurement and starts a 
negative duty cycle measurement on the current :MEASure:SOURce. If the 
optional source parameter is specified, the current source is modified.
Query Syntax :MEASure:NDUTy? [<source>]
The :MEASure:NDUTy? query measures and outputs the negative duty cycle of the 
signal specified by the :MEASure:SOURce command. The value returned for the 
duty cycle is the ratio of the negative pulse width to the period. The negative pulse 
width and the period of the specified signal are measured, then the duty cycle is 
calculated with the following formula:
-duty cycle = (-pulse width/period)*100
Return Format <value><NL>
<value> ::= ratio of negative pulse width to period in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:PERiod" on page 365
??":MEASure:NWIDth" on page 362
??":MEASure:SOURce" on page 373
??":MEASure:DUTYcycle" on page 358
NOTE The signal must be displayed to make the measurement. This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-nwidth"></a>
### `:MEASure:NWIDth`

Guide page: 362.

#### Guide page 362

362 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:NWIDth
 (see page 786)
Command Syntax :MEASure:NWIDth [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r> | EXTernal}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:NWIDth command installs a screen measurement and starts a 
negative pulse width measurement. If the optional source parameter is not 
specified, the current source is modified.
Query Syntax :MEASure:NWIDth? [<source>]
The :MEASure:NWIDth? query measures and outputs the width of the negative 
pulse on the screen closest to the trigger reference using the midpoint between 
the upper and lower thresholds.
FOR the negative pulse closest to the trigger point:
width = (time at trailing rising edge - time at leading falling edge)
Return Format <value><NL>
<value> ::= negative pulse width in seconds in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:PWIDth" on page 368
??":MEASure:PERiod" on page 365
NOTE This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-overshoot"></a>
### `:MEASure:OVERshoot`

Guide page: 363.

#### Guide page 363

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 363
 
:MEASure:OVERshoot
 (see page 786)
Command Syntax :MEASure:OVERshoot [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:OVERshoot command installs a screen measurement and starts an 
overshoot measurement. If the optional source parameter is specified, the current 
source is modified.
Query Syntax :MEASure:OVERshoot? [<source>]
The :MEASure:OVERshoot? query measures and returns the overshoot of the edge 
closest to the trigger reference, displayed on the screen. The method used to 
determine overshoot is to make three different vertical value measurements: Vtop, 
Vbase, and either Vmax or Vmin, depending on whether the edge is rising or 
falling.
For a rising edge:
overshoot = ((Vmax-Vtop) / (Vtop-Vbase)) x 100
For a falling edge:
overshoot = ((Vbase-Vmin) / (Vtop-Vbase)) x 100
Vtop and Vbase are taken from the normal histogram of all waveform vertical 
values. The extremum of Vmax or Vmin is taken from the waveform interval right 
after the chosen edge, halfway to the next edge. This more restricted definition is 
used instead of the normal one, because it is conceivable that a signal may have 
more preshoot than overshoot, and the normal extremum would then be 
dominated by the preshoot of the following edge.
Return Format <overshoot><NL>
<overshoot>::= the percent of the overshoot of the selected waveform in
NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:PREShoot" on page 367
??":MEASure:SOURce" on page 373
??":MEASure:VMAX" on page 382
NOTE This command is not available if the source is FFT (Fast Fourier Transform).

#### Guide page 364

364 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
??":MEASure:VTOP" on page 387
??":MEASure:VBASe" on page 381
??":MEASure:VMIN" on page 383


<a id="measure-period"></a>
### `:MEASure:PERiod`

Guide page: 365.

#### Guide page 365

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 365
 
:MEASure:PERiod
 (see page 786)
Command Syntax :MEASure:PERiod [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r> | EXTernal}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:PERiod command installs a screen measurement and starts the 
period measurement. If the optional source parameter is specified, the current 
source is modified.
Query Syntax :MEASure:PERiod? [<source>]
The :MEASure:PERiod? query measures and outputs the period of the cycle closest 
to the trigger reference on the screen. The period is measured at the midpoint of 
the upper and lower thresholds.
IF the edge closest to the trigger reference on screen is rising:
THEN period = (time at trailing rising edge - time at leading rising edge)
ELSE period = (time at trailing falling edge - time at leading falling edge)
Return Format <value><NL>
<value> ::= waveform period in seconds in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:NWIDth" on page 362
??":MEASure:PWIDth" on page 368
??":MEASure:FREQuency" on page 360
Example Code ??"Example Code" on page 373
NOTE This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-phase"></a>
### `:MEASure:PHASe`

Guide page: 366.

#### Guide page 366

366 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:PHASe
 (see page 786)
Command Syntax :MEASure:PHASe [<source1>][,<source2>]
<source1>, <source2> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:PHASe command places the instrument in the continuous 
measurement mode and starts a phase measurement.
Query Syntax :MEASure:PHASe? [<source1>][,<source2>]
The :MEASure:PHASe? query measures and returns the phase between the 
specified sources.
A phase measurement is a combination of the period and delay measurements. 
First, the period is measured on source1. Then the delay is measured between 
source1 and source2. The edges used for delay are the source1 rising edge used 
for the period measurement closest to the horizontal reference and the rising edge 
on source 2. See :MEASure:DELay for more detail on selecting the 2nd edge.
The phase is calculated as follows:
phase = (delay / period of input 1) x 360
Return Format <value><NL>
<value> ::= the phase angle value in degrees in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:DELay" on page 356
??":MEASure:PERiod" on page 365
??":MEASure:SOURce" on page 373


<a id="measure-preshoot"></a>
### `:MEASure:PREShoot`

Guide page: 367.

#### Guide page 367

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 367
 
:MEASure:PREShoot
 (see page 786)
Command Syntax :MEASure:PREShoot [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:PREShoot command installs a screen measurement and starts a 
preshoot measurement. If the optional source parameter is specified, the current 
source is modified.
Query Syntax :MEASure:PREShoot? [<source>]
The :MEASure:PREShoot? query measures and returns the preshoot of the edge 
closest to the trigger, displayed on the screen. The method used to determine 
preshoot is to make three different vertical value measurements: Vtop, Vbase, and 
either Vmin or Vmax, depending on whether the edge is rising or falling.
For a rising edge:
preshoot = ((Vmin-Vbase) / (Vtop-Vbase)) x 100
For a falling edge:
preshoot = ((Vmax-Vtop) / (Vtop-Vbase)) x 100
Vtop and Vbase are taken from the normal histogram of all waveform vertical 
values. The extremum of Vmax or Vmin is taken from the waveform interval right 
before the chosen edge, halfway back to the previous edge. This more restricted 
definition is used instead of the normal one, because it is likely that a signal may 
have more overshoot than preshoot, and the normal extremum would then be 
dominated by the overshoot of the preceding edge.
Return Format <value><NL>
<value> ::= the percent of preshoot of the selected waveform
in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:VMIN" on page 383
??":MEASure:VMAX" on page 382
??":MEASure:VTOP" on page 387
??":MEASure:VBASe" on page 381


<a id="measure-pwidth"></a>
### `:MEASure:PWIDth`

Guide page: 368.

#### Guide page 368

368 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:PWIDth
 (see page 786)
Command Syntax :MEASure:PWIDth [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r> | EXTernal}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:PWIDth command installs a screen measurement and starts the 
positive pulse width measurement. If the optional source parameter is specified, 
the current source is modified.
Query Syntax :MEASure:PWIDth? [<source>]
The :MEASure:PWIDth? query measures and outputs the width of the displayed 
positive pulse closest to the trigger reference. Pulse width is measured at the 
midpoint of the upper and lower thresholds.
IF the edge on the screen closest to the trigger is falling:
THEN width = (time at trailing falling edge - time at leading rising edge)
ELSE width = (time at leading falling edge - time at leading rising edge)
Return Format <value><NL>
<value> ::= width of positive pulse in seconds in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:NWIDth" on page 362
??":MEASure:PERiod" on page 365
NOTE This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-results"></a>
### `:MEASure:RESults`

Guide page: 369.

#### Guide page 369

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 369
 
:MEASure:RESults
 (see page 786)
Query Syntax :MEASure:RESults?
The :MEASure:RESults? query returns the results of the continuously displayed 
measurements. The response to the MEASure:RESults? query is a list of 
comma-separated values.
If more than one measurement is running continuously, the :MEASure:RESults 
return values are duplicated for each continuous measurement from the first to 
last result displayed. Each result returned is separated from the previous result by 
a comma. There is a maximum of 4 measurements that can be continuously 
displayed at a time.
When no quick measurements are installed, the :MEASure:RESults? query returns 
nothing (empty string).
Return Format <result_list><NL>
<result_list> ::= comma-separated list of measurement results
See Also ??"Introduction to :MEASure Commands" on page 347


<a id="measure-risetime"></a>
### `:MEASure:RISetime`

Guide page: 370.

#### Guide page 370

370 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:RISetime
 (see page 786)
Command Syntax :MEASure: RISetime [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:RISetime command installs a screen measurement and starts a 
rise-time measurement. If the optional source parameter is specified, the current 
source is modified.
Query Syntax :MEASure: RISetime? [<source>]
The :MEASure:RISetime? query measures and outputs the rise time of the 
displayed rising (positive-going) edge closest to the trigger reference. For 
maximum measurement accuracy, set the sweep speed as fast as possible while 
leaving the leading edge of the waveform on the display. The rise time is 
determined by measuring the time at the lower threshold of the rising edge and 
the time at the upper threshold of the rising edge, then calculating the rise time 
with the following formula:
rise time = time at upper threshold - time at lower threshold
Return Format <value><NL>
<value> ::= rise time in seconds in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:FALLtime" on page 359
NOTE This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-sdeviation"></a>
### `:MEASure:SDEViation`

Guide page: 371.

#### Guide page 371

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 371
 
:MEASure:SDEViation
 (see page 786)
Command Syntax :MEASure:SDEViation [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1-2 or 1-4 (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:SDEViation command installs a screen measurement and starts std 
deviation measurement. If the optional source parameter is specified, the current 
source is modified.
Query Syntax :MEASure:SDEViation? [<source>]
The :MEASure:SDEViation? query measures and outputs the std deviation of the 
selected waveform. The oscilloscope computes the std deviation on all displayed 
data points.
Return Format <value><NL>
<value> ::= calculated std deviation value in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:VRMS" on page 385
??":MEASure:SOURce" on page 373
NOTE This ":MEASure:VRMS DISPlay, AC" command is the preferred syntax for making standard deviation measurements.
NOTE This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-show"></a>
### `:MEASure:SHOW`

Guide page: 372.

#### Guide page 372

372 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:SHOW
 (see page 786)
Command Syntax :MEASure:SHOW <show>
<show> ::= {1 | ON}
The :MEASure:SHOW command enables markers for tracking measurements on 
the display. This feature is always on.
Query Syntax :MEASure:SHOW?
The :MEASure:SHOW? query returns the current state of the markers.
Return Format <show><NL>
<show> ::= 1
See Also ??"Introduction to :MEASure Commands" on page 347


<a id="measure-source"></a>
### `:MEASure:SOURce`

Guide page: 373.

#### Guide page 373

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 373
 
:MEASure:SOURce
 (see page 786)
Command Syntax :MEASure:SOURce <source1>[,<source2>]
<source1>,<source2> ::= {CHANnel<n> | FUNCtion
| MATH | WMEMory<r> | EXTernal}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:SOURce command sets the default sources for measurements. The 
specified sources are used as the sources for the MEASure subsystem commands 
if the sources are not explicitly set with the command.
If a source is specified for any measurement, the current source is changed to this 
new value.
If :MARKer:MODE is set to OFF or MANual, setting :MEASure:SOURce to 
CHANnel<n>, FUNCtion, or MATH will also set :MARKer:X1Y1source to source1 
and :MARKer:X2Y2source to source2.
EXTernal is only a valid source for the counter measurement (and <source1>).
Query Syntax :MEASure:SOURce?
The :MEASure:SOURce? query returns the current source selections. Source2 
applies only to :MEASure:DELay and :MEASure:PHASe measurements.
Return Format <source1>,<source2><NL>
<source1>,<source2> ::= {CHAN<n> | FUNC | WMWM<r>
|EXT}
See Also: ??"Introduction to :MEASure Commands" on page 347
??":MARKer:MODE" on page 326
??":MARKer:X1Y1source" on page 328
??":MARKer:X2Y2source" on page 330
??":MEASure:DELay" on page 356
??":MEASure:PHASe" on page 366
Example Code ' MEASURE - The commands in the MEASURE subsystem are used to make
' measurements on displayed waveforms.
myScope.WriteString ":MEASURE:SOURCE CHANNEL1" ' Source to measure.
myScope.WriteString ":MEASURE:FREQUENCY?" ' Query for frequency.
NOTE MATH is an alias for FUNCtion. The query will return FUNC if the source is FUNCtion or MATH.

#### Guide page 374

374 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
varQueryResult = myScope.ReadNumber ' Read frequency.
MsgBox "Frequency:" + vbCrLf _
+ FormatNumber(varQueryResult / 1000, 4) + " kHz"
myScope.WriteString ":MEASURE:DUTYCYCLE?" ' Query for duty cycle.
varQueryResult = myScope.ReadNumber ' Read duty cycle.
MsgBox "Duty cycle:" + vbCrLf _
+ FormatNumber(varQueryResult, 3) + "%"
myScope.WriteString ":MEASURE:RISETIME?" ' Query for risetime.
varQueryResult = myScope.ReadNumber ' Read risetime.
MsgBox "Risetime:" + vbCrLf _
+ FormatNumber(varQueryResult * 1000000, 4) + " us"
myScope.WriteString ":MEASURE:VPP?" ' Query for Pk to Pk voltage.
varQueryResult = myScope.ReadNumber ' Read VPP.
MsgBox "Peak to peak voltage:" + vbCrLf _
+ FormatNumber(varQueryResult, 4) + " V"
myScope.WriteString ":MEASURE:VMAX?" ' Query for Vmax.
varQueryResult = myScope.ReadNumber ' Read Vmax.
MsgBox "Maximum voltage:" + vbCrLf _
+ FormatNumber(varQueryResult, 4) + " V"
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="measure-tedge"></a>
### `:MEASure:TEDGe`

Guide page: 375.

#### Guide page 375

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 375
 
:MEASure:TEDGe
 (see page 786)
Query Syntax :MEASure:TEDGe? <slope><occurrence>[,<source>]
<slope> ::= direction of the waveform. A rising slope is indicated by a
space or plus sign (+). A falling edge is indicated by a
minus sign (-).
<occurrence> ::= the transition to be reported. If the occurrence number
is one, the first crossing from the left screen edge is
reported. If the number is two, the second crossing is
reported, etc.
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r> | EXTernal}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
When the :MEASure:TEDGe query is sent, the displayed signal is searched for the 
specified transition. The time interval between the trigger event and this 
occurrence is returned as the response to the query. The sign of the slope selects a 
rising (+) or falling (-) edge. If no sign is specified for the slope, it is assumed to be 
the rising edge.
The magnitude of occurrence defines the occurrence to be reported. For example, 
+3 returns the time for the third time the waveform crosses the midpoint threshold 
in the positive direction. Once this crossing is found, the oscilloscope reports the 
time at that crossing in seconds, with the trigger point (time zero) as the reference.
If the specified crossing cannot be found, the oscilloscope reports +9.9E+37. This 
value is returned if the waveform does not cross the specified vertical value, or if 
the waveform does not cross the specified vertical value for the specific number of 
times in the direction specified.
You can make delay and phase measurements using the MEASure:TEDGe 
command:
Delay = time at the nth rising or falling edge of the channel - time at the same 
edge of another channel
Phase = (delay between channels / period of channel) x 360
For an example of making a delay and phase measurement, see ":MEASure:TEDGe 
Code" on page 376.
If the optional source parameter is specified, the current source is modified.
NOTE This query is not available if the source is FFT (Fast Fourier Transform).

#### Guide page 376

376 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
Return Format <value><NL>
<value> ::= time in seconds of the specified transition in NR3 format
:MEASure:TEDGe
Code
' Make a delay measurement between channel 1 and 2.
Dim dblChan1Edge1 As Double
Dim dblChan2Edge1 As Double
Dim dblChan1Edge2 As Double
Dim dblDelay As Double
Dim dblPeriod As Double
Dim dblPhase As Double
' Query time at 1st rising edge on ch1.
myScope.WriteString ":MEASURE:TEDGE? +1, CHAN1"
' Read time at edge 1 on ch 1.
dblChan1Edge1 = myScope.ReadNumber
' Query time at 1st rising edge on ch2.
myScope.WriteString ":MEASURE:TEDGE? +1, CHAN2"
' Read time at edge 1 on ch 2.
dblChan2Edge1 = myScope.ReadNumber
' Calculate delay time between ch1 and ch2.
dblDelay = dblChan2Edge1 - dblChan1Edge1
' Write calculated delay time to screen.
MsgBox "Delay = " + vbCrLf + CStr(dblDelay)
' Make a phase difference measurement between channel 1 and 2.
' Query time at 1st rising edge on ch1.
myScope.WriteString ":MEASURE:TEDGE? +2, CHAN1"
' Read time at edge 2 on ch 1.
dblChan1Edge2 = myScope.ReadNumber
' Calculate period of ch 1.
dblPeriod = dblChan1Edge2 - dblChan1Edge1
' Calculate phase difference between ch1 and ch2.
dblPhase = (dblDelay / dblPeriod) * 360
MsgBox "Phase = " + vbCrLf + CStr(dblPhase)
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:TVALue" on page 377
??":MEASure:VTIMe" on page 386


<a id="measure-tvalue"></a>
### `:MEASure:TVALue`

Guide page: 377.

#### Guide page 377

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 377
 
:MEASure:TVALue
 (see page 786)
Query Syntax :MEASure:TVALue? <value>, [<slope>]<occurrence>[,<source>]
<value> ::= the vertical value that the waveform must cross. The
value can be volts or a math function value such as dB,
Vs, or V/s.
<slope> ::= direction of the waveform. A rising slope is indicated
by a plus sign (+). A falling edge is indicated by a
minus sign (-).
<occurrence> ::= the transition to be reported. If the occurrence
number is one, the first crossing is reported. If
the number is two, the second crossing is reported,
etc.
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
When the :MEASure:TVALue? query is sent, the displayed signal is searched for 
the specified value level and transition. The time interval between the trigger event 
and this defined occurrence is returned as the response to the query.
The specified value can be negative or positive. To specify a negative value, use a 
minus sign (-). The sign of the slope selects a rising (+) or falling (-) edge. If no sign 
is specified for the slope, it is assumed to be the rising edge.
The magnitude of the occurrence defines the occurrence to be reported. For 
example, +3 returns the time for the third time the waveform crosses the specified 
value level in the positive direction. Once this value crossing is found, the 
oscilloscope reports the time at that crossing in seconds, with the trigger point 
(time zero) as the reference.
If the specified crossing cannot be found, the oscilloscope reports +9.9E+37. This 
value is returned if the waveform does not cross the specified value, or if the 
waveform does not cross the specified value for the specified number of times in 
the direction specified.
If the optional source parameter is specified, the current source is modified.
Return Format <value><NL>
<value> ::= time in seconds of the specified value crossing in
NR3 format
NOTE This query is not available if the source is FFT (Fast Fourier Transform).

#### Guide page 378

378 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:TEDGe" on page 375
??":MEASure:VTIMe" on page 386


<a id="measure-vamplitude"></a>
### `:MEASure:VAMPlitude`

Guide page: 379.

#### Guide page 379

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 379
 
:MEASure:VAMPlitude
 (see page 786)
Command Syntax :MEASure:VAMPlitude [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:VAMPlitude command installs a screen measurement and starts a 
vertical amplitude measurement. If the optional source parameter is specified, the 
current source is modified.
Query Syntax :MEASure:VAMPlitude? [<source>]
The :MEASure:VAMPlitude? query measures and returns the vertical amplitude of 
the waveform. To determine the amplitude, the instrument measures Vtop and 
Vbase, then calculates the amplitude as follows:
vertical amplitude = Vtop - Vbase
Return Format <value><NL>
<value> ::= the amplitude of the selected waveform in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:VBASe" on page 381
??":MEASure:VTOP" on page 387
??":MEASure:VPP" on page 384


<a id="measure-vaverage"></a>
### `:MEASure:VAVerage`

Guide page: 380.

#### Guide page 380

380 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:VAVerage
 (see page 786)
Command Syntax :MEASure:VAVerage [<interval>][,][<source>]
<interval> ::= {CYCLe | DISPlay}
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | WMEMory<r>}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:VAVerage command installs a screen measurement and starts an 
average value measurement. If the optional source parameter is specified, the 
current source is modified.
The <interval> option lets you specify the measurement interval: either an integral 
number of cycles, or the full screen. If <interval> is not specified, DISPlay is 
implied.
Query Syntax :MEASure:VAVerage? [<interval>][,][<source>]
The :MEASure:VAVerage? query returns the average value of an integral number of 
periods of the signal. If at least three edges are not present, the oscilloscope 
averages all data points.
Return Format <value><NL>
<value> ::= calculated average value in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373


<a id="measure-vbase"></a>
### `:MEASure:VBASe`

Guide page: 381.

#### Guide page 381

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 381
 
:MEASure:VBASe
 (see page 786)
Command Syntax :MEASure:VBASe [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:VBASe command installs a screen measurement and starts a 
waveform base value measurement. If the optional source parameter is specified, 
the current source is modified.
Query Syntax :MEASure:VBASe? [<source>]
The :MEASure:VBASe? query returns the vertical value at the base of the 
waveform. The base value of a pulse is normally not the same as the minimum 
value.
Return Format <base_voltage><NL>
<base_voltage> ::= value at the base of the selected waveform in
NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:VTOP" on page 387
??":MEASure:VAMPlitude" on page 379
??":MEASure:VMIN" on page 383
NOTE This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-vmax"></a>
### `:MEASure:VMAX`

Guide page: 382.

#### Guide page 382

382 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:VMAX
 (see page 786)
Command Syntax :MEASure:VMAX [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | WMEMory<r>}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:VMAX command installs a screen measurement and starts a 
maximum vertical value measurement. If the optional source parameter is 
specified, the current source is modified.
Query Syntax :MEASure:VMAX? [<source>]
The :MEASure:VMAX? query measures and outputs the maximum vertical value 
present on the selected waveform.
Return Format <value><NL>
<value> ::= maximum vertical value of the selected waveform in
NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:VMIN" on page 383
??":MEASure:VPP" on page 384
??":MEASure:VTOP" on page 387


<a id="measure-vmin"></a>
### `:MEASure:VMIN`

Guide page: 383.

#### Guide page 383

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 383
 
:MEASure:VMIN
 (see page 786)
Command Syntax :MEASure:VMIN [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:VMIN command installs a screen measurement and starts a 
minimum vertical value measurement. If the optional source parameter is 
specified, the current source is modified.
Query Syntax :MEASure:VMIN? [<source>]
The :MEASure:VMIN? query measures and outputs the minimum vertical value 
present on the selected waveform.
Return Format <value><NL>
<value> ::= minimum vertical value of the selected waveform in
NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:VBASe" on page 381
??":MEASure:VMAX" on page 382
??":MEASure:VPP" on page 384


<a id="measure-vpp"></a>
### `:MEASure:VPP`

Guide page: 384.

#### Guide page 384

384 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:VPP
 (see page 786)
Command Syntax :MEASure:VPP [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:VPP command installs a screen measurement and starts a vertical 
peak-to-peak measurement. If the optional source parameter is specified, the 
current source is modified.
Query Syntax :MEASure:VPP? [<source>]
The :MEASure:VPP? query measures the maximum and minimum vertical value for 
the selected source, then calculates the vertical peak-to-peak value and returns 
that value. The peak-to-peak value (Vpp) is calculated with the following formula:
Vpp = Vmax - Vmin
Vmax and Vmin are the vertical maximum and minimum values present on the 
selected source.
Return Format <value><NL>
<value> ::= vertical peak to peak value in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:VMAX" on page 382
??":MEASure:VMIN" on page 383
??":MEASure:VAMPlitude" on page 379


<a id="measure-vrms"></a>
### `:MEASure:VRMS`

Guide page: 385.

#### Guide page 385

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 385
 
:MEASure:VRMS
 (see page 786)
Command Syntax :MEASure:VRMS [<interval>][,<type>][,<source>]
<interval> ::= {CYCLe | DISPlay}
<type> ::= {AC | DC}
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:VRMS command installs a screen measurement and starts an RMS 
value measurement. If the optional source parameter is specified, the current 
source is modified.
The <interval> option lets you specify the measurement interval: either an integral 
number of cycles, or the full screen. If <interval> is not specified, DISPlay is 
implied.
The <type> option lets you choose between a DC RMS measurement and an AC 
RMS measurement. If <type> is not specified, DC is implied.
Query Syntax :MEASure:VRMS? [<interval>][,<type>][,<source>]
The :MEASure:VRMS? query measures and outputs the dc RMS value of the 
selected waveform. The dc RMS value is measured on an integral number of 
periods of the displayed signal. If at least three edges are not present, the 
oscilloscope computes the RMS value on all displayed data points.
Return Format <value><NL>
<value> ::= calculated dc RMS value in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
NOTE This command is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-vtime"></a>
### `:MEASure:VTIMe`

Guide page: 386.

#### Guide page 386

386 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:VTIMe
 (see page 786)
Query Syntax :MEASure:VTIMe? <vtime_argument>[,<source>]
<vtime_argument> ::= time from trigger in seconds
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r> | EXTernal}
<n> ::= 1 to (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:VTIMe? query returns the value at a specified time on the source 
specified with :MEASure:SOURce. The specified time must be on the screen and is 
referenced to the trigger event. If the optional source parameter is specified, the 
current source is modified.
For the EXT digital waveform source, the returned value is either 1 or 0, based on 
the threshold voltage setting.
Return Format <value><NL>
<value> ::= value at the specified time in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:TEDGe" on page 375
??":MEASure:TVALue" on page 377
NOTE This query is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-vtop"></a>
### `:MEASure:VTOP`

Guide page: 387.

#### Guide page 387

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 387
 
:MEASure:VTOP
 (see page 786)
Command Syntax :MEASure:VTOP [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:VTOP command installs a screen measurement and starts a 
waveform top value measurement.
Query Syntax :MEASure:VTOP? [<source>]
The :MEASure:VTOP? query returns the vertical value at the top of the waveform. 
The top value of the pulse is normally not the same as the maximum value.
Return Format <value><NL>
<value> ::= vertical value at the top of the waveform in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373
??":MEASure:VMAX" on page 382
??":MEASure:VAMPlitude" on page 379
??":MEASure:VBASe" on page 381
NOTE This query is not available if the source is FFT (Fast Fourier Transform).


<a id="measure-window"></a>
### `:MEASure:WINDow`

Guide page: 388.

#### Guide page 388

388 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:WINDow
 (see page 786)
Command Syntax :MEASure:WINDow <type>
<type> ::= {MAIN | ZOOM | AUTO}
When the zoomed time base is displayed, the :MEASure:WINDow command lets 
you specify the measurement window:
??MAIN ??the measurement window is the upper, Main window.
??ZOOM ??the measurement window is the lower, Zoom window.
??AUTO ??the measurement is attempted in the lower, Zoom window; if it cannot 
be made there, the upper, Main window is used.
Query Syntax :MEASure:WINDow?
The :MEASure:WINDow? query returns the current measurement window setting.
Return Format <type><NL>
<type> ::= {MAIN | ZOOM | AUTO}
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:SOURce" on page 373


<a id="measure-xmax"></a>
### `:MEASure:XMAX`

Guide page: 389.

#### Guide page 389

:MEASure Commands 20
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 389
 
:MEASure:XMAX
 (see page 786)
Command Syntax :MEASure:XMAX [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1-2 or 1-4 (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:XMAX command installs a screen measurement and starts an 
X-at-Max-Y measurement on the selected window. If the optional source 
parameter is specified, the current source is modified.
Query Syntax :MEASure:XMAX? [<source>]
The :MEASure:XMAX? query measures and returns the horizontal axis value at 
which the maximum vertical value occurs. If the optional source is specified, the 
current source is modified.
Return Format <value><NL>
<value> ::= horizontal value of the maximum in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:XMIN" on page 390
??":MEASure:TMAX" on page 723
NOTE :MEASure:XMAX is an alias for :MEASure:TMAX.


<a id="measure-xmin"></a>
### `:MEASure:XMIN`

Guide page: 390.

#### Guide page 390

390 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
20 :MEASure Commands
 
:MEASure:XMIN
 (see page 786)
Command Syntax :MEASure:XMIN [<source>]
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1-2 or 1-4 (# of analog channels) in NR1 format
<r> ::= 1-2 in NR1 format
The :MEASure:XMIN command installs a screen measurement and starts an 
X-at-Min-Y measurement on the selected window. If the optional source 
parameter is specified, the current source is modified.
Query Syntax :MEASure:XMIN? [<source>]
The :MEASure:XMIN? query measures and returns the horizontal axis value at 
which the minimum vertical value occurs. If the optional source is specified, the 
current source is modified.
Return Format <value><NL>
<value> ::= horizontal value of the minimum in NR3 format
See Also ??"Introduction to :MEASure Commands" on page 347
??":MEASure:XMAX" on page 389
??":MEASure:TMIN" on page 724
NOTE :MEASure:XMIN is an alias for :MEASure:TMIN.

#### Guide page 391

391
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
21 :MTESt Commands
Mask testing is available on the DSOX1000-Series oscilloscope models.
The MTESt subsystem commands and queries control the mask test features. See 
"Introduction to :MTESt Commands" on page 393.
Table 66 :MTESt Commands Summary
Command Query Options and Query Returns
:MTESt:ALL {{0 | OFF} 
| {1 | ON}} (see 
page 396)
:MTESt:ALL? (see 
page 396)
{0 | 1}
:MTESt:AMASk:CREate 
(see page 397)
n/a n/a
:MTESt:AMASk:SOURce 
<source> (see 
page 398)
:MTESt:AMASk:SOURce? 
(see page 398)
<source> ::= CHANnel<n>
<n> ::= {1 | 2 | 3 | 4} for 4ch 
models
<n> ::= {1 | 2} for 2ch models
:MTESt:AMASk:UNITs 
<units> (see page 399)
:MTESt:AMASk:UNITs? 
(see page 399)
<units> ::= {CURRent | DIVisions}
:MTESt:AMASk:XDELta 
<value> (see page 400)
:MTESt:AMASk:XDELta? 
(see page 400)
<value> ::= X delta value in NR3 
format
:MTESt:AMASk:YDELta 
<value> (see page 401)
:MTESt:AMASk:YDELta? 
(see page 401)
<value> ::= Y delta value in NR3 
format
n/a :MTESt:COUNt:FWAVefor
ms? [CHANnel<n>] (see 
page 402)
<failed> ::= number of failed 
waveforms in NR1 format
:MTESt:COUNt:RESet 
(see page 403)
n/a n/a
n/a :MTESt:COUNt:TIME? 
(see page 404)
<time> ::= elapsed seconds in NR3 
format
n/a :MTESt:COUNt:WAVeform
s? (see page 405)
<count> ::= number of waveforms 
in NR1 format

#### Guide page 392

392 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:DATA <mask> 
(see page 406)
:MTESt:DATA? (see 
page 406)
<mask> ::= data in IEEE 488.2 # 
format.
:MTESt:DELete (see 
page 407)
n/a n/a
:MTESt:ENABle {{0 | 
OFF} | {1 | ON}} (see 
page 408)
:MTESt:ENABle? (see 
page 408)
{0 | 1}
:MTESt:LOCK {{0 | 
OFF} | {1 | ON}} (see 
page 409)
:MTESt:LOCK? (see 
page 409)
{0 | 1}
:MTESt:RMODe <rmode> 
(see page 410)
:MTESt:RMODe? (see 
page 410)
<rmode> ::= {FORever | TIME | 
SIGMa | WAVeforms}
:MTESt:RMODe:FACTion:
MEASure {{0 | OFF} | 
{1 | ON}} (see 
page 411)
:MTESt:RMODe:FACTion:
MEASure? (see 
page 411)
{0 | 1}
:MTESt:RMODe:FACTion:
PRINt {{0 | OFF} | {1 
| ON}} (see page 412)
:MTESt:RMODe:FACTion:
PRINt? (see page 412)
{0 | 1}
:MTESt:RMODe:FACTion:
SAVE {{0 | OFF} | {1 
| ON}} (see page 413)
:MTESt:RMODe:FACTion:
SAVE? (see page 413)
{0 | 1}
:MTESt:RMODe:FACTion:
STOP {{0 | OFF} | {1 
| ON}} (see page 414)
:MTESt:RMODe:FACTion:
STOP? (see page 414)
{0 | 1}
:MTESt:RMODe:SIGMa 
<level> (see page 415)
:MTESt:RMODe:SIGMa? 
(see page 415)
<level> ::= from 0.1 to 9.3 in 
NR3 format
:MTESt:RMODe:TIME 
<seconds> (see 
page 416)
:MTESt:RMODe:TIME? 
(see page 416)
<seconds> ::= from 1 to 86400 in 
NR3 format
:MTESt:RMODe:WAVeform
s <count> (see 
page 417)
:MTESt:RMODe:WAVeform
s? (see page 417)
<count> ::= number of waveforms 
in NR1 format
:MTESt:SCALe:BIND {{0 
| OFF} | {1 | ON}} 
(see page 418)
:MTESt:SCALe:BIND? 
(see page 418)
{0 | 1}
:MTESt:SCALe:X1 
<x1_value> (see 
page 419)
:MTESt:SCALe:X1? (see 
page 419)
<x1_value> ::= X1 value in NR3 
format
Table 66 :MTESt Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 393

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 393
 
Introduction to
:MTESt Commands
Mask testing automatically compares the current displayed waveform with the 
boundaries of a set of polygons that you define. Any waveform or sample that falls 
within the boundaries of one or more polygons is recorded as a failure.
Reporting the Setup
Use :MTESt? to query setup information for the MTESt subsystem.
Return Format
The following is a sample response from the :MTESt? query. In this case, the query 
was issued following a *RST command.
:MTES:SOUR CHAN1;ENAB 0;LOCK 1;:MTES:AMAS:SOUR CHAN1;UNIT DIV;XDEL
+2.50000000E-001;YDEL +2.50000000E-001;:MTES:SCAL:X1 +200.000E-06;XDEL
+400.000E-06;Y1 -3.00000E+00;Y2 +3.00000E+00;BIND 0;:MTES:RMOD
FOR;RMOD:TIME +1E+00;WAV 1000;SIGM +6.0E+00;:MTES:RMOD:FACT:STOP
0;PRIN 0;SAVE 0
Example Code
' Mask testing commands example.
' -------------------------------------------------------------------
Option Explicit
Public myMgr As VisaComLib.ResourceManager
Public myScope As VisaComLib.FormattedIO488
Public varQueryResult As Variant
Public strQueryResult As String
:MTESt:SCALe:XDELta 
<xdelta_value> (see 
page 420)
:MTESt:SCALe:XDELta? 
(see page 420)
<xdelta_value> ::= X delta value 
in NR3 format
:MTESt:SCALe:Y1 
<y1_value> (see 
page 421)
:MTESt:SCALe:Y1? (see 
page 421)
<y1_value> ::= Y1 value in NR3 
format
:MTESt:SCALe:Y2 
<y2_value> (see 
page 422)
:MTESt:SCALe:Y2? (see 
page 422)
<y2_value> ::= Y2 value in NR3 
format
:MTESt:SOURce 
<source> (see 
page 423)
:MTESt:SOURce? (see 
page 423)
<source> ::= {CHANnel<n> | NONE}
<n> ::= {1 | 2 | 3 | 4} for 4ch 
models
<n> ::= {1 | 2} for 2ch models
n/a :MTESt:TITLe? (see 
page 424)
<title> ::= a string of up to 128 
ASCII characters
Table 66 :MTESt Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 394

394 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
Private Declare Sub Sleep Lib "kernel32" (ByVal dwMilliseconds As Long)
Sub Main()
On Error GoTo VisaComError
' Create the VISA COM I/O resource.
Set myMgr = New VisaComLib.ResourceManager
Set myScope = New VisaComLib.FormattedIO488
Set myScope.IO = _
myMgr.Open("USB0::0x0957::0x17A6::US50210029::0::INSTR")
myScope.IO.Clear ' Clear the interface.
' Make sure oscilloscope is running.
myScope.WriteString ":RUN"
' Set mask test termination conditions.
myScope.WriteString ":MTESt:RMODe SIGMa"
myScope.WriteString ":MTESt:RMODe?"
strQueryResult = myScope.ReadString
Debug.Print "Mask test termination mode: " + strQueryResult
myScope.WriteString ":MTESt:RMODe:SIGMa 4.2"
myScope.WriteString ":MTESt:RMODe:SIGMa?"
varQueryResult = myScope.ReadNumber
Debug.Print "Mask test termination 'test sigma': " + _
FormatNumber(varQueryResult)
' Use auto-mask to create mask.
myScope.WriteString ":MTESt:AMASk:SOURce CHANnel1"
myScope.WriteString ":MTESt:AMASk:SOURce?"
strQueryResult = myScope.ReadString
Debug.Print "Mask test auto-mask source: " + strQueryResult
myScope.WriteString ":MTESt:AMASk:UNITs DIVisions"
myScope.WriteString ":MTESt:AMASk:UNITs?"
strQueryResult = myScope.ReadString
Debug.Print "Mask test auto-mask units: " + strQueryResult
myScope.WriteString ":MTESt:AMASk:XDELta 0.1"
myScope.WriteString ":MTESt:AMASk:XDELta?"
varQueryResult = myScope.ReadNumber
Debug.Print "Mask test auto-mask X delta: " + _
FormatNumber(varQueryResult)
myScope.WriteString ":MTESt:AMASk:YDELta 0.1"
myScope.WriteString ":MTESt:AMASk:YDELta?"
varQueryResult = myScope.ReadNumber
Debug.Print "Mask test auto-mask Y delta: " + _
FormatNumber(varQueryResult)
' Enable "Auto Mask Created" event (bit 10, &H400)
myScope.WriteString "*CLS"
myScope.WriteString ":MTEenable " + CStr(CInt("&H400"))
' Create mask.

#### Guide page 395

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 395
 
myScope.WriteString ":MTESt:AMASk:CREate"
Debug.Print "Auto-mask created, mask test automatically enabled."
' Set up timeout variables.
Dim lngTimeout As Long ' Max millisecs to wait.
Dim lngElapsed As Long
lngTimeout = 60000 ' 60 seconds.
' Wait until mask is created.
lngElapsed = 0
Do While lngElapsed <= lngTimeout
myScope.WriteString ":OPERegister:CONDition?"
varQueryResult = myScope.ReadNumber
' Operation Status Condition Register MTE bit (bit 9, &H200).
If (varQueryResult And &H200) <> 0 Then
Exit Do
Else
Sleep 100 ' Small wait to prevent excessive queries.
lngElapsed = lngElapsed + 100
End If
Loop
' Look for RUN bit = stopped (mask test termination).
lngElapsed = 0
Do While lngElapsed <= lngTimeout
myScope.WriteString ":OPERegister:CONDition?"
varQueryResult = myScope.ReadNumber
' Operation Status Condition Register RUN bit (bit 3, &H8).
If (varQueryResult And &H8) = 0 Then
Exit Do
Else
Sleep 100 ' Small wait to prevent excessive queries.
lngElapsed = lngElapsed + 100
End If
Loop
' Get total waveforms, failed waveforms, and test time.
myScope.WriteString ":MTESt:COUNt:WAVeforms?"
strQueryResult = myScope.ReadString
Debug.Print "Mask test total waveforms: " + strQueryResult
myScope.WriteString ":MTESt:COUNt:FWAVeforms?"
strQueryResult = myScope.ReadString
Debug.Print "Mask test failed waveforms: " + strQueryResult
myScope.WriteString ":MTESt:COUNt:TIME?"
strQueryResult = myScope.ReadString
Debug.Print "Mask test elapsed seconds: " + strQueryResult
Exit Sub
VisaComError:
MsgBox "VISA COM Error:" + vbCrLf + Err.Description
End Sub


<a id="mtest-all"></a>
### `:MTESt:ALL`

Guide page: 396.

#### Guide page 396

396 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:ALL
 (see page 786)
Command Syntax :MTESt:ALL <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}}
The :MTESt:ALL command specifies the channel(s) that are included in the mask 
test:
??ON ??All displayed analog channels are included in the mask test.
??OFF ??Just the selected source channel is included in the test.
Query Syntax :MTESt:ENABle?
The :MTESt:ENABle? query returns the current setting.
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to :MTESt Commands" on page 393


<a id="mtest-amask-create"></a>
### `:MTESt:AMASk:CREate`

Guide page: 397.

#### Guide page 397

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 397
 
:MTESt:AMASk:CREate
 (see page 786)
Command Syntax :MTESt:AMASk:CREate
The :MTESt:AMASk:CREate command automatically constructs a mask around the 
current selected channel, using the tolerance parameters defined by the 
:MTESt:AMASk:XDELta, :MTESt:AMASk:YDELta, and :MTESt:AMASk:UNITs 
commands. The mask only encompasses the portion of the waveform visible on 
the display, so you must ensure that the waveform is acquired and displayed 
consistently to obtain repeatable results.
The :MTESt:SOURce command selects the channel and should be set before using 
this command.
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:AMASk:XDELta" on page 400
??":MTESt:AMASk:YDELta" on page 401
??":MTESt:AMASk:UNITs" on page 399
??":MTESt:AMASk:SOURce" on page 398
??":MTESt:SOURce" on page 423
Example Code ??"Example Code" on page 393


<a id="mtest-amask-source"></a>
### `:MTESt:AMASk:SOURce`

Guide page: 398.

#### Guide page 398

398 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:AMASk:SOURce
 (see page 786)
Command Syntax :MTESt:AMASk:SOURce <source>
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) in NR1 format
The :MTESt:AMASk:SOURce command selects the source for the interpretation of 
the :MTESt:AMASk:XDELta and :MTESt:AMASk:YDELta parameters when 
:MTESt:AMASk:UNITs is set to CURRent.
When UNITs are CURRent, the XDELta and YDELta parameters are defined in 
terms of the channel units, as set by the :CHANnel<n>:UNITs command, of the 
selected source.
Suppose that UNITs are CURRent and that you set SOURce to CHANNEL1, which 
is using units of volts. Then you can define AMASk:XDELta in terms of volts and 
AMASk:YDELta in terms of seconds.
This command is the same as the :MTESt:SOURce command.
Query Syntax :MTESt:AMASk:SOURce?
The :MTESt:AMASk:SOURce? query returns the currently set source.
Return Format <source> ::= CHAN<n>
<n> ::= 1 to (# analog channels) in NR1 format
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:AMASk:XDELta" on page 400
??":MTESt:AMASk:YDELta" on page 401
??":MTESt:AMASk:UNITs" on page 399
??":MTESt:SOURce" on page 423
Example Code ??"Example Code" on page 393


<a id="mtest-amask-units"></a>
### `:MTESt:AMASk:UNITs`

Guide page: 399.

#### Guide page 399

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 399
 
:MTESt:AMASk:UNITs
 (see page 786)
Command Syntax :MTESt:AMASk:UNITs <units>
<units> ::= {CURRent | DIVisions}
The :MTESt:AMASk:UNITs command alters the way the mask test subsystem 
interprets the tolerance parameters for automasking as defined by 
:MTESt:AMASk:XDELta and :MTESt:AMASk:YDELta commands.
??CURRent ??the mask test subsystem uses the units as set by the 
:CHANnel<n>:UNITs command, usually time for ?X and voltage for ?Y.
??DIVisions ??the mask test subsystem uses the graticule as the measurement 
system, so tolerance settings are specified as parts of a screen division. The 
mask test subsystem maintains separate XDELta and YDELta settings for 
CURRent and DIVisions. Thus, XDELta and YDELta are not converted to new 
values when the UNITs setting is changed.
Query Syntax :MTESt:AMASk:UNITs?
The :MTESt:AMASk:UNITs query returns the current measurement units setting for 
the mask test automask feature.
Return Format <units><NL>
<units> ::= {CURR | DIV}
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:AMASk:XDELta" on page 400
??":MTESt:AMASk:YDELta" on page 401
??":CHANnel<n>:UNITs" on page 220
??":MTESt:AMASk:SOURce" on page 398
??":MTESt:SOURce" on page 423
Example Code ??"Example Code" on page 393


<a id="mtest-amask-xdelta"></a>
### `:MTESt:AMASk:XDELta`

Guide page: 400.

#### Guide page 400

400 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:AMASk:XDELta
 (see page 786)
Command Syntax :MTESt:AMASk:XDELta <value>
<value> ::= X delta value in NR3 format
The :MTESt:AMASk:XDELta command sets the tolerance in the X direction around 
the waveform for the automasking feature. The absolute value of the tolerance will 
be added and subtracted to horizontal values of the waveform to determine the 
boundaries of the mask.
The horizontal tolerance value is interpreted based on the setting specified by the 
:MTESt:AMASk:UNITs command; thus, if you specify 250-E3, the setting for 
:MTESt:AMASk:UNITs is CURRent, and the current setting specifies time in the 
horizontal direction, the tolerance will be 簣250 ms. If the setting for 
:MTESt:AMASk:UNITs is DIVisions, the same X delta value will set the tolerance to 
簣250 millidivisions, or 1/4 of a division.
Query Syntax :MTESt:AMASk:XDELta?
The :MTEST:AMASk:XDELta? query returns the current setting of the ?X tolerance 
for automasking. If your computer program will interpret this value, it should also 
request the current measurement system using the :MTESt:AMASk:UNITs query.
Return Format <value><NL>
<value> ::= X delta value in NR3 format
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:AMASk:UNITs" on page 399
??":MTESt:AMASk:YDELta" on page 401
??":MTESt:AMASk:SOURce" on page 398
??":MTESt:SOURce" on page 423
Example Code ??"Example Code" on page 393


<a id="mtest-amask-ydelta"></a>
### `:MTESt:AMASk:YDELta`

Guide page: 401.

#### Guide page 401

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 401
 
:MTESt:AMASk:YDELta
 (see page 786)
Command Syntax :MTESt:AMASk:YDELta <value>
<value> ::= Y delta value in NR3 format
The :MTESt:AMASk:YDELta command sets the vertical tolerance around the 
waveform for the automasking feature. The absolute value of the tolerance will be 
added and subtracted to vertical values of the waveform to determine the 
boundaries of the mask.
The vertical tolerance value is interpreted based on the setting specified by the 
:MTESt:AMASk:UNITs command; thus, if you specify 250-E3, the setting for 
:MTESt:AMASk:UNITs is CURRent, and the current setting specifies voltage in the 
vertical direction, the tolerance will be 簣250 mV. If the setting for 
:MTESt:AMASk:UNITs is DIVisions, the same Y delta value will set the tolerance to 
簣250 millidivisions, or 1/4 of a division.
Query Syntax :MTESt:AMASk:YDELta?
The :MTESt:AMASk:YDELta? query returns the current setting of the ?Y tolerance 
for automasking. If your computer program will interpret this value, it should also 
request the current measurement system using the :MTESt:AMASk:UNITs query.
Return Format <value><NL>
<value> ::= Y delta value in NR3 format
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:AMASk:UNITs" on page 399
??":MTESt:AMASk:XDELta" on page 400
??":MTESt:AMASk:SOURce" on page 398
??":MTESt:SOURce" on page 423
Example Code ??"Example Code" on page 393


<a id="mtest-count-fwaveforms"></a>
### `:MTESt:COUNt:FWAVeforms`

Guide page: 402.

#### Guide page 402

402 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:COUNt:FWAVeforms
 (see page 786)
Query Syntax :MTESt:COUNt:FWAVeforms? [CHANnel<n>]
<n> ::= 1 to (# analog channels) in NR1 format
The :MTESt:COUNt:FWAVeforms? query returns the total number of failed 
waveforms in the current mask test run. This count is for all regions and all 
waveforms collected on the channel specified by the optional parameter or 
collected on the currently specified source channel (:MTESt:SOURce) if there is no 
parameter.
Return Format <failed><NL>
<failed> ::= number of failed waveforms in NR1 format.
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:COUNt:WAVeforms" on page 405
??":MTESt:COUNt:TIME" on page 404
??":MTESt:COUNt:RESet" on page 403
??":MTESt:SOURce" on page 423
Example Code ??"Example Code" on page 393


<a id="mtest-count-reset"></a>
### `:MTESt:COUNt:RESet`

Guide page: 403.

#### Guide page 403

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 403
 
:MTESt:COUNt:RESet
 (see page 786)
Command Syntax :MTESt:COUNt:RESet
The :MTESt:COUNt:RESet command resets the mask statistics.
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:COUNt:WAVeforms" on page 405
??":MTESt:COUNt:FWAVeforms" on page 402
??":MTESt:COUNt:TIME" on page 404


<a id="mtest-count-time"></a>
### `:MTESt:COUNt:TIME`

Guide page: 404.

#### Guide page 404

404 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:COUNt:TIME
 (see page 786)
Query Syntax :MTESt:COUNt:TIME?
The :MTESt:COUNt:TIME? query returns the elapsed time in the current mask test 
run.
Return Format <time><NL>
<time> ::= elapsed seconds in NR3 format.
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:COUNt:WAVeforms" on page 405
??":MTESt:COUNt:FWAVeforms" on page 402
??":MTESt:COUNt:RESet" on page 403
Example Code ??"Example Code" on page 393


<a id="mtest-count-waveforms"></a>
### `:MTESt:COUNt:WAVeforms`

Guide page: 405.

#### Guide page 405

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 405
 
:MTESt:COUNt:WAVeforms
 (see page 786)
Query Syntax :MTESt:COUNt:WAVeforms?
The :MTESt:COUNt:WAVeforms? query returns the total number of waveforms 
acquired in the current mask test run.
Return Format <count><NL>
<count> ::= number of waveforms in NR1 format.
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:COUNt:FWAVeforms" on page 402
??":MTESt:COUNt:TIME" on page 404
??":MTESt:COUNt:RESet" on page 403
Example Code ??"Example Code" on page 393


<a id="mtest-data"></a>
### `:MTESt:DATA`

Guide page: 406.

#### Guide page 406

406 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:DATA
 (see page 786)
Command Syntax :MTESt:DATA <mask>
<mask> ::= binary block data in IEEE 488.2 # format.
The :MTESt:DATA command loads a mask from binary block data. These are the 
data bytes found in a *.msk file.
Query Syntax :MTESt:DATA?
The :MTESt:DATA? query returns a mask in binary block data format. The format 
for the data transmission is the # definite-length format defined in the IEEE 488.2 
specification.
Return Format <mask><NL>
<mask> ::= binary block data in IEEE 488.2 # format
See Also ??":SAVE:MASK[:STARt]" on page 442
??":RECall:MASK[:STARt]" on page 428


<a id="mtest-delete"></a>
### `:MTESt:DELete`

Guide page: 407.

#### Guide page 407

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 407
 
:MTESt:DELete
 (see page 786)
Command Syntax :MTESt:DELete
The :MTESt:DELete command clears the currently loaded mask.
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:AMASk:CREate" on page 397


<a id="mtest-enable"></a>
### `:MTESt:ENABle`

Guide page: 408.

#### Guide page 408

408 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:ENABle
 (see page 786)
Command Syntax :MTESt:ENABle <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}}
The :MTESt:ENABle command enables or disables the mask test features.
??ON ??Enables the mask test features.
??OFF ??Disables the mask test features.
Query Syntax :MTESt:ENABle?
The :MTESt:ENABle? query returns the current state of mask test features.
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to :MTESt Commands" on page 393


<a id="mtest-lock"></a>
### `:MTESt:LOCK`

Guide page: 409.

#### Guide page 409

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 409
 
:MTESt:LOCK
 (see page 786)
Command Syntax :MTESt:LOCK <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}}
The :MTESt:LOCK command enables or disables the mask lock feature:
??ON ??Locks a mask to the SOURce. As the vertical or horizontal scaling or 
position of the SOURce changes, the mask is redrawn accordingly.
??OFF ??The mask is static and does not move.
Query Syntax :MTESt:LOCK?
The :MTESt:LOCK? query returns the current mask lock setting.
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:SOURce" on page 423


<a id="mtest-rmode"></a>
### `:MTESt:RMODe`

Guide page: 410.

#### Guide page 410

410 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:RMODe
 (see page 786)
Command Syntax :MTESt:RMODe <rmode>
<rmode> ::= {FORever | SIGMa | TIME | WAVeforms}
The :MTESt:RMODe command specifies the termination conditions for the mask 
test:
??FORever ??the mask test runs until it is turned off.
??SIGMa ??the mask test runs until the Sigma level is reached. This level is set by 
the ":MTESt:RMODe:SIGMa" on page 415 command.
??TIME ??the mask test runs for a fixed amount of time. The amount of time is set 
by the ":MTESt:RMODe:TIME" on page 416 command.
??WAVeforms ??the mask test runs until a fixed number of waveforms are 
acquired. The number of waveforms is set by the ":MTESt:RMODe:WAVeforms" 
on page 417 command.
Query Syntax :MTESt:RMODe?
The :MTESt:RMODe? query returns the currently set termination condition.
Return Format <rmode><NL>
<rmode> ::= {FOR | SIGM | TIME | WAV}
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:RMODe:SIGMa" on page 415
??":MTESt:RMODe:TIME" on page 416
??":MTESt:RMODe:WAVeforms" on page 417
Example Code ??"Example Code" on page 393


<a id="mtest-rmode-faction-measure"></a>
### `:MTESt:RMODe:FACTion:MEASure`

Guide page: 411.

#### Guide page 411

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 411
 
:MTESt:RMODe:FACTion:MEASure
 (see page 786)
Command Syntax :MTESt:RMODe:FACTion:MEASure <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}}
The :MTESt:RMODe:FACTion:MEASure command sets measuring only mask 
failures on or off.
When ON, measurements and measurement statistics run only on waveforms that 
contain a mask violation; passing waveforms do not affect measurements and 
measurement statistics.
This mode is not available when the acquisition mode is set to Averaging.
Query Syntax :MTESt:RMODe:FACTion:MEASure?
The :MTESt:RMODe:FACTion:MEASure? query returns the current mask failure 
measure setting.
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:RMODe:FACTion:PRINt" on page 412
??":MTESt:RMODe:FACTion:SAVE" on page 413
??":MTESt:RMODe:FACTion:STOP" on page 414


<a id="mtest-rmode-faction-print"></a>
### `:MTESt:RMODe:FACTion:PRINt`

Guide page: 412.

#### Guide page 412

412 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:RMODe:FACTion:PRINt
 (see page 786)
Command Syntax :MTESt:RMODe:FACTion:PRINt <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}}
The :MTESt:RMODe:FACTion:PRINt command sets printing on mask failures on or 
off.
See Chapter 18, ??HARDcopy Commands,??starting on page 311 for more 
information on setting the hardcopy device and formatting options.
Query Syntax :MTESt:RMODe:FACTion:PRINt?
The :MTESt:RMODe:FACTion:PRINt? query returns the current mask failure print 
setting.
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:RMODe:FACTion:MEASure" on page 411
??":MTESt:RMODe:FACTion:SAVE" on page 413
??":MTESt:RMODe:FACTion:STOP" on page 414
NOTE Setting :MTESt:RMODe:FACTion:PRINt ON automatically sets :MTESt:RMODe:FACTion:SAVE OFF.


<a id="mtest-rmode-faction-save"></a>
### `:MTESt:RMODe:FACTion:SAVE`

Guide page: 413.

#### Guide page 413

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 413
 
:MTESt:RMODe:FACTion:SAVE
 (see page 786)
Command Syntax :MTESt:RMODe:FACTion:SAVE <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}}
The :MTESt:RMODe:FACTion:SAVE command sets saving on mask failures on or 
off.
See Chapter 23, ??SAVE Commands,??starting on page 433 for more information 
on save options.
Query Syntax :MTESt:RMODe:FACTion:SAVE?
The :MTESt:RMODe:FACTion:SAVE? query returns the current mask failure save 
setting.
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:RMODe:FACTion:MEASure" on page 411
??":MTESt:RMODe:FACTion:PRINt" on page 412
??":MTESt:RMODe:FACTion:STOP" on page 414
NOTE Setting :MTESt:RMODe:FACTion:SAVE ON automatically sets :MTESt:RMODe:FACTion:PRINt OFF.


<a id="mtest-rmode-faction-stop"></a>
### `:MTESt:RMODe:FACTion:STOP`

Guide page: 414.

#### Guide page 414

414 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:RMODe:FACTion:STOP
 (see page 786)
Command Syntax :MTESt:RMODe:FACTion:STOP <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}}
The :MTESt:RMODe:FACTion:STOP command sets stopping on a mask failure on 
or off. When this setting is ON and a mask violation is detected, the mask test is 
stopped and the acquisition system is stopped.
Query Syntax :MTESt:RMODe:FACTion:STOP?
The :MTESt:RMODe:FACTion:STOP? query returns the current mask failure stop 
setting.
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:RMODe:FACTion:MEASure" on page 411
??":MTESt:RMODe:FACTion:PRINt" on page 412
??":MTESt:RMODe:FACTion:SAVE" on page 413


<a id="mtest-rmode-sigma"></a>
### `:MTESt:RMODe:SIGMa`

Guide page: 415.

#### Guide page 415

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 415
 
:MTESt:RMODe:SIGMa
 (see page 786)
Command Syntax :MTESt:RMODe:SIGMa <level>
<level> ::= from 0.1 to 9.3 in NR3 format
When the :MTESt:RMODe command is set to SIGMa, the :MTESt:RMODe:SIGMa 
command sets the test sigma level to which a mask test runs. Test sigma is the 
best achievable process sigma, assuming no failures. (Process sigma is calculated 
using the number of failures per test.) The test sigma level indirectly specifies the 
number of waveforms that must be tested (in order to reach the sigma level).
Query Syntax :MTESt:RMODe:SIGMa?
The :MTESt:RMODe:SIGMa? query returns the current Sigma level setting.
Return Format <level><NL>
<level> ::= from 0.1 to 9.3 in NR3 format
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:RMODe" on page 410
Example Code ??"Example Code" on page 393


<a id="mtest-rmode-time"></a>
### `:MTESt:RMODe:TIME`

Guide page: 416.

#### Guide page 416

416 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:RMODe:TIME
 (see page 786)
Command Syntax :MTESt:RMODe:TIME <seconds>
<seconds> ::= from 1 to 86400 in NR3 format
When the :MTESt:RMODe command is set to TIME, the :MTESt:RMODe:TIME 
command sets the number of seconds for a mask test to run.
Query Syntax :MTESt:RMODe:TIME?
The :MTESt:RMODe:TIME? query returns the number of seconds currently set.
Return Format <seconds><NL>
<seconds> ::= from 1 to 86400 in NR3 format
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:RMODe" on page 410


<a id="mtest-rmode-waveforms"></a>
### `:MTESt:RMODe:WAVeforms`

Guide page: 417.

#### Guide page 417

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 417
 
:MTESt:RMODe:WAVeforms
 (see page 786)
Command Syntax :MTESt:RMODe:WAVeforms <count>
<count> ::= number of waveforms in NR1 format
from 1 to 2,000,000,000
When the :MTESt:RMODe command is set to WAVeforms, the 
:MTESt:RMODe:WAVeforms command sets the number of waveform acquisitions 
that are mask tested.
Query Syntax :MTESt:RMODe:WAVeforms?
The :MTESt:RMODe:WAVeforms? query returns the number of waveforms 
currently set.
Return Format <count><NL>
<count> ::= number of waveforms in NR1 format
from 1 to 2,000,000,000
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:RMODe" on page 410


<a id="mtest-scale-bind"></a>
### `:MTESt:SCALe:BIND`

Guide page: 418.

#### Guide page 418

418 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:SCALe:BIND
 (see page 786)
Command Syntax :MTESt:SCALe:BIND <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}}
The :MTESt:SCALe:BIND command enables or disables Bind 1 & 0 Levels (Bind -1 
& 0 Levels for inverted masks) control:
?㏕N ??
If the Bind 1 & 0 Levels control is enabled, the 1 Level and the 0 Level controls 
track each other. Adjusting either the 1 Level or the 0 Level control shifts the 
position of the mask up or down without changing its size.
If the Bind -1 & 0 Levels control is enabled, the -1 Level and the 0 Level controls 
track each other. Adjusting either the -1 Level or the 0 Level control shifts the 
position of the mask up or down without changing its size.
??OFF ??
If the Bind 1 & 0 Levels control is disabled, adjusting either the 1 Level or the 0 
Level control changes the vertical height of the mask.
If the Bind -1 & 0 Levels control is disabled, adjusting either the -1 Level or the 
0 Level control changes the vertical height of the mask.
Query Syntax :MTESt:SCALe:BIND?
The :MTESt:SCALe:BIND? query returns the value of the Bind 1&0 control (Bind 
-1&0 for inverted masks).
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:SCALe:X1" on page 419
??":MTESt:SCALe:XDELta" on page 420
??":MTESt:SCALe:Y1" on page 421
??":MTESt:SCALe:Y2" on page 422


<a id="mtest-scale-x1"></a>
### `:MTESt:SCALe:X1`

Guide page: 419.

#### Guide page 419

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 419
 
:MTESt:SCALe:X1
 (see page 786)
Command Syntax :MTESt:SCALe:X1 <x1_value>
<x1_value> ::= X1 value in NR3 format
The :MTESt:SCALe:X1 command defines where X=0 in the base coordinate system 
used for mask testing. The other X-coordinate is defined by the 
:MTESt:SCALe:XDELta command. Once the X1 and XDELta coordinates are set, all 
X values of vertices in the mask regions are defined with respect to this value, 
according to the equation:
X = (X * ?X) + X1
Thus, if you set X1 to 100 ms, and XDELta to 100 ms, an X value of 0.100 is a 
vertex at 110 ms.
The oscilloscope uses this equation to normalize vertices. This simplifies 
reprogramming to handle different data rates. For example, if you halve the period 
of the waveform of interest, you need only to adjust the XDELta value to set up the 
mask for the new waveform.
The X1 value is a time value specifying the location of the X1 coordinate, which will 
then be treated as X=0 for mask regions coordinates.
Query Syntax :MTESt:SCALe:X1?
The :MTESt:SCALe:X1? query returns the current X1 coordinate setting.
Return Format <x1_value><NL>
<x1_value> ::= X1 value in NR3 format
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:SCALe:BIND" on page 418
??":MTESt:SCALe:XDELta" on page 420
??":MTESt:SCALe:Y1" on page 421
??":MTESt:SCALe:Y2" on page 422


<a id="mtest-scale-xdelta"></a>
### `:MTESt:SCALe:XDELta`

Guide page: 420.

#### Guide page 420

420 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:SCALe:XDELta
 (see page 786)
Command Syntax :MTESt:SCALe:XDELta <xdelta_value>
<xdelta_value> ::= X delta value in NR3 format
The :MTESt:SCALe:XDELta command defines the position of the X2 marker with 
respect to the X1 marker. In the mask test coordinate system, the X1 marker 
defines where X=0; thus, the X2 marker defines where X=1.
Because all X vertices of the regions defined for mask testing are normalized with 
respect to X1 and ?X, redefining ?X also moves those vertices to stay in the same 
locations with respect to X1 and ?X. Thus, in many applications, it is best if you 
define XDELta as a pulse width or bit period. Then, a change in data rate without 
corresponding changes in the waveform can easily be handled by changing ?X.
The X-coordinate of polygon vertices is normalized using this equation:
X = (X * ?X) + X1
The X delta value is a time value specifying the distance of the X2 marker with 
respect to the X1 marker.
For example, if the period of the waveform you wish to test is 1 ms, setting ?X to 
1 ms ensures that the waveform's period is between the X1 and X2 markers.
Query Syntax :MTESt:SCALe:XDELta?
The :MTESt:SCALe:XDELta? query returns the current value of ?X.
Return Format <xdelta_value><NL>
<xdelta_value> ::= X delta value in NR3 format
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:SCALe:BIND" on page 418
??":MTESt:SCALe:X1" on page 419
??":MTESt:SCALe:Y1" on page 421
??":MTESt:SCALe:Y2" on page 422


<a id="mtest-scale-y1"></a>
### `:MTESt:SCALe:Y1`

Guide page: 421.

#### Guide page 421

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 421
 
:MTESt:SCALe:Y1
 (see page 786)
Command Syntax :MTESt:SCALe:Y1 <y1_value>
<y1_value> ::= Y1 value in NR3 format
The :MTESt:SCALe:Y1 command defines where Y=0 in the coordinate system for 
mask testing. All Y values of vertices in the coordinate system are defined with 
respect to the boundaries set by SCALe:Y1 and SCALe:Y2 according to the 
equation:
Y = (Y * (Y2 - Y1)) + Y1
Thus, if you set Y1 to 100 mV, and Y2 to 1 V, a Y value of 0.100 in a vertex is at 
190 mV.
The Y1 value is a voltage value specifying the point at which Y=0.
Query Syntax :MTESt:SCALe:Y1?
The :MTESt:SCALe:Y1? query returns the current setting of the Y1 marker.
Return Format <y1_value><NL>
<y1_value> ::= Y1 value in NR3 format
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:SCALe:BIND" on page 418
??":MTESt:SCALe:X1" on page 419
??":MTESt:SCALe:XDELta" on page 420
??":MTESt:SCALe:Y2" on page 422


<a id="mtest-scale-y2"></a>
### `:MTESt:SCALe:Y2`

Guide page: 422.

#### Guide page 422

422 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:SCALe:Y2
 (see page 786)
Command Syntax :MTESt:SCALe:Y2 <y2_value>
<y2_value> ::= Y2 value in NR3 format
The :MTESt:SCALe:Y2 command defines the Y2 marker in the coordinate system 
for mask testing. All Y values of vertices in the coordinate system are defined with 
respect to the boundaries defined by SCALe:Y1 and SCALe:Y2 according to the 
following equation:
Y = (Y * (Y2 - Y1)) + Y1
Thus, if you set Y1 to 100 mV, and Y2 to 1 V, a Y value of 0.100 in a vertex is at 
190 mV.
The Y2 value is a voltage value specifying the location of the Y2 marker.
Query Syntax :MTESt:SCALe:Y2?
The :MTESt:SCALe:Y2? query returns the current setting of the Y2 marker.
Return Format <y2_value><NL>
<y2_value> ::= Y2 value in NR3 format
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:SCALe:BIND" on page 418
??":MTESt:SCALe:X1" on page 419
??":MTESt:SCALe:XDELta" on page 420
??":MTESt:SCALe:Y1" on page 421


<a id="mtest-source"></a>
### `:MTESt:SOURce`

Guide page: 423.

#### Guide page 423

:MTESt Commands 21
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 423
 
:MTESt:SOURce
 (see page 786)
Command Syntax :MTESt:SOURce <source>
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) in NR1 format
The :MTESt:SOURce command selects the channel which is configured by the 
commands contained in a mask file when it is loaded.
Query Syntax :MTESt:SOURce?
The :MTESt:SOURce? query returns the channel which is configured by the 
commands contained in the current mask file.
Return Format <source><NL>
<source> ::= {CHAN<n> | NONE}
<n> ::= 1 to (# analog channels) in NR1 format
See Also ??"Introduction to :MTESt Commands" on page 393
??":MTESt:AMASk:SOURce" on page 398


<a id="mtest-title"></a>
### `:MTESt:TITLe`

Guide page: 424.

#### Guide page 424

424 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
21 :MTESt Commands
 
:MTESt:TITLe
 (see page 786)
Query Syntax :MTESt:TITLe?
The :MTESt:TITLe? query returns the mask title which is a string of up to 128 
characters. The title is displayed in the mask test dialog box and mask test tab 
when a mask file is loaded.
Return Format <title><NL>
<title> ::= a string of up to 128 ASCII characters.
See Also ??"Introduction to :MTESt Commands" on page 393

#### Guide page 425

425
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
22 :RECall Commands
Recall previously saved oscilloscope setups, reference waveforms, and masks.
Introduction to
:RECall Commands
The :RECall subsystem provides commands to recall previously saved oscilloscope 
setups, reference waveforms, and masks.
Reporting the Setup
Table 67 :RECall Commands Summary
Command Query Options and Query Returns
:RECall:FILename 
<base_name> (see 
page 427)
:RECall:FILename? 
(see page 427)
<base_name> ::= quoted ASCII 
string
:RECall:MASK[:STARt] 
[<file_spec>] (see 
page 428)
n/a <file_spec> ::= {<internal_loc> 
| <file_name>}
<internal_loc> ::= 0-3; an 
integer in NR1 format
<file_name> ::= quoted ASCII 
string
:RECall:PWD 
<path_name> (see 
page 429)
:RECall:PWD? (see 
page 429)
<path_name> ::= quoted ASCII 
string
:RECall:SETup[:STARt] 
[<file_spec>] (see 
page 430)
n/a <file_spec> ::= {<internal_loc> 
| <file_name>}
<internal_loc> ::= 0-9; an 
integer in NR1 format
<file_name> ::= quoted ASCII 
string
:RECall:WMEMory<r>[:S
TARt] [<file_name>] 
(see page 431)
n/a <r> ::= 1-2 in NR1 format
<file_name> ::= quoted ASCII 
string
If extension included in file 
name, it must be ".h5".

#### Guide page 426

426 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
22 :RECall Commands
 
Use :RECall? to query setup information for the RECall subsystem.
Return Format
The following is a sample response from the :RECall? query. In this case, the query 
was issued following the *RST command.
:REC:FIL "scope_0"


<a id="recall-filename"></a>
### `:RECall:FILename`

Guide page: 427.

#### Guide page 427

:RECall Commands 22
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 427
 
:RECall:FILename
 (see page 786)
Command Syntax :RECall:FILename <base_name>
<base_name> ::= quoted ASCII string
The :RECall:FILename command specifies the source for any RECall operations.
Query Syntax :RECall:FILename?
The :RECall:FILename? query returns the current RECall filename.
Return Format <base_name><NL>
<base_name> ::= quoted ASCII string
See Also ??"Introduction to :RECall Commands" on page 425
??":RECall:SETup[:STARt]" on page 430
??":SAVE:FILename" on page 436
NOTE This command specifies a file's base name only, without path information or an extension.


<a id="recall-mask-start"></a>
### `:RECall:MASK[:STARt]`

Guide page: 428.

#### Guide page 428

428 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
22 :RECall Commands
 
:RECall:MASK[:STARt]
 (see page 786)
Command Syntax :RECall:MASK[:STARt] [<file_spec>]
<file_spec> ::= {<internal_loc> | <file_name>}
<internal_loc> ::= 0-3; an integer in NR1 format
<file_name> ::= quoted ASCII string
The :RECall:MASK[:STARt] command recalls a mask.
See Also ??"Introduction to :RECall Commands" on page 425
??":RECall:FILename" on page 427
??":SAVE:MASK[:STARt]" on page 442
??":MTESt:DATA" on page 406
NOTE If a file extension is provided as part of a specified <file_name>, it must be ".msk".


<a id="recall-pwd"></a>
### `:RECall:PWD`

Guide page: 429.

#### Guide page 429

:RECall Commands 22
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 429
 
:RECall:PWD
 (see page 786)
Command Syntax :RECall:PWD <path_name>
<path_name> ::= quoted ASCII string
The :RECall:PWD command sets the present working directory for recall 
operations.
Query Syntax :RECall:PWD?
The :RECall:PWD? query returns the currently set working directory for recall 
operations.
Return Format <path_name><NL>
<path_name> ::= quoted ASCII string
See Also ??"Introduction to :RECall Commands" on page 425
??":SAVE:PWD" on page 444


<a id="recall-setup-start"></a>
### `:RECall:SETup[:STARt]`

Guide page: 430.

#### Guide page 430

430 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
22 :RECall Commands
 
:RECall:SETup[:STARt]
 (see page 786)
Command Syntax :RECall:SETup[:STARt] [<file_spec>]
<file_spec> ::= {<internal_loc> | <file_name>}
<internal_loc> ::= 0-9; an integer in NR1 format
<file_name> ::= quoted ASCII string
The :RECall:SETup[:STARt] command recalls an oscilloscope setup.
See Also ??"Introduction to :RECall Commands" on page 425
??":RECall:FILename" on page 427
??":SAVE:SETup[:STARt]" on page 445
NOTE If a file extension is provided as part of a specified <file_name>, it must be ".scp".


<a id="recall-wmemory-r-start"></a>
### `:RECall:WMEMory<r>[:STARt]`

Guide page: 431.

#### Guide page 431

:RECall Commands 22
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 431
 
:RECall:WMEMory<r>[:STARt]
 (see page 786)
Command Syntax :RECall:WMEMory<r>[:STARt] [<file_name>]
<r> ::= 1-2 in NR1 format
<file_name> ::= quoted ASCII string
The :RECall:WMEMory<r>[:STARt] command recalls a reference waveform.
See Also ??"Introduction to :RECall Commands" on page 425
??":RECall:FILename" on page 427
??":SAVE:WMEMory[:STARt]" on page 452
NOTE If a file extension is provided as part of a specified <file_name>, it must be ".h5".

#### Guide page 432

432 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
22 :RECall Commands

#### Guide page 433

433
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
23 :SAVE Commands
Save oscilloscope setups, screen images, and data. See "Introduction to :SAVE 
Commands" on page 434.
Table 68 :SAVE Commands Summary
Command Query Options and Query Returns
:SAVE:FILename 
<base_name> (see 
page 436)
:SAVE:FILename? (see 
page 436)
<base_name> ::= quoted ASCII 
string
:SAVE:IMAGe[:STARt] 
[<file_name>] (see 
page 437)
n/a <file_name> ::= quoted ASCII 
string
:SAVE:IMAGe:FACTors 
{{0 | OFF} | {1 | 
ON}} (see page 438)
:SAVE:IMAGe:FACTors? 
(see page 438)
{0 | 1}
:SAVE:IMAGe:FORMat 
<format> (see 
page 439)
:SAVE:IMAGe:FORMat? 
(see page 439)
<format> ::= {TIFF | {BMP | 
BMP24bit} | BMP8bit | PNG | NONE}
:SAVE:IMAGe:INKSaver 
{{0 | OFF} | {1 | 
ON}} (see page 440)
:SAVE:IMAGe:INKSaver? 
(see page 440)
{0 | 1}
:SAVE:IMAGe:PALette 
<palette> (see 
page 441)
:SAVE:IMAGe:PALette? 
(see page 441)
<palette> ::= {COLor | GRAYscale 
| MONochrome}
:SAVE:MASK[:STARt] 
[<file_spec>] (see 
page 442)
n/a <file_spec> ::= {<internal_loc> 
| <file_name>}
<internal_loc> ::= 0-3; an 
integer in NR1 format
<file_name> ::= quoted ASCII 
string
:SAVE:MULTi[:STARt] 
[<file_name>] (see 
page 443)
n/a <file_name> ::= quoted ASCII 
string

#### Guide page 434

434 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
23 :SAVE Commands
 
Introduction to
:SAVE Commands
The :SAVE subsystem provides commands to save oscilloscope setups, screen 
images, and data.
:SAVE:PWD <path_name> 
(see page 444)
:SAVE:PWD? (see 
page 444)
<path_name> ::= quoted ASCII 
string
:SAVE:SETup[:STARt] 
[<file_spec>] (see 
page 445)
n/a <file_spec> ::= {<internal_loc> 
| <file_name>}
<internal_loc> ::= 0-9; an 
integer in NR1 format
<file_name> ::= quoted ASCII 
string
:SAVE:WAVeform[:STARt
] [<file_name>] (see 
page 446)
n/a <file_name> ::= quoted ASCII 
string
:SAVE:WAVeform:FORMat 
<format> (see 
page 447)
:SAVE:WAVeform:FORMat
? (see page 447)
<format> ::= {ASCiixy | CSV | 
BINary | NONE}
:SAVE:WAVeform:LENGth 
<length> (see 
page 448)
:SAVE:WAVeform:LENGth
? (see page 448)
<length> ::= 100 to max. length; 
an integer in NR1 format
:SAVE:WAVeform:LENGth
:MAX {{0 | OFF} | {1 
| ON}} (see page 449)
:SAVE:WAVeform:LENGth
:MAX? (see page 449)
{0 | 1}
:SAVE:WAVeform:SEGMen
ted <option> (see 
page 450)
:SAVE:WAVeform:SEGMen
ted? (see page 450)
<option> ::= {ALL | CURRent}
:SAVE:WMEMory:SOURce 
<source> (see 
page 451)
:SAVE:WMEMory:SOURce? 
(see page 451)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) 
in NR1 format
<r> ::= 1-2 in NR1 format
NOTE: Only ADD or SUBtract math 
operations can be saved as 
reference waveforms.
<return_value> ::= <source>
:SAVE:WMEMory[:STARt] 
[<file_name>] (see 
page 452)
n/a <file_name> ::= quoted ASCII 
string
If extension included in file 
name, it must be ".h5".
Table 68 :SAVE Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 435

:SAVE Commands 23
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 435
 
:SAV is an acceptable short form for :SAVE.
Reporting the Setup
Use :SAVE? to query setup information for the SAVE subsystem.
Return Format
The following is a sample response from the :SAVE? query. In this case, the query 
was issued following the *RST command.
:SAVE:FIL "";:SAVE:IMAG:AREA GRAT;FACT 0;FORM TIFF;INKS 0;PAL
MON;:SAVE:PWD "C:/setups/";:SAVE:WAV:FORM NONE;LENG 1000;SEGM CURR


<a id="save-filename"></a>
### `:SAVE:FILename`

Guide page: 436.

#### Guide page 436

436 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
23 :SAVE Commands
 
:SAVE:FILename
 (see page 786)
Command Syntax :SAVE:FILename <base_name>
<base_name> ::= quoted ASCII string
The :SAVE:FILename command specifies the source for any SAVE operations.
Query Syntax :SAVE:FILename?
The :SAVE:FILename? query returns the current SAVE filename.
Return Format <base_name><NL>
<base_name> ::= quoted ASCII string
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:IMAGe[:STARt]" on page 437
??":SAVE:SETup[:STARt]" on page 445
??":SAVE:WAVeform[:STARt]" on page 446
??":SAVE:PWD" on page 444
??":RECall:FILename" on page 427
NOTE This command specifies a file's base name only, without path information or an extension.


<a id="save-image-start"></a>
### `:SAVE:IMAGe[:STARt]`

Guide page: 437.

#### Guide page 437

:SAVE Commands 23
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 437
 
:SAVE:IMAGe[:STARt]
 (see page 786)
Command Syntax :SAVE:IMAGe[:STARt] [<file_name>]
<file_name> ::= quoted ASCII string
The :SAVE:IMAGe[:STARt] command saves an image.
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:IMAGe:FACTors" on page 438
??":SAVE:IMAGe:FORMat" on page 439
??":SAVE:IMAGe:INKSaver" on page 440
??":SAVE:IMAGe:PALette" on page 441
??":SAVE:FILename" on page 436
NOTE Be sure to set the :SAVE:IMAGe:FORMat before saving an image. If the format is NONE, the save image command will not succeed.
NOTE If a file extension is provided as part of a specified <file_name>, and it does not match the extension expected by the format specified in :SAVE:IMAGe:FORMat, the format will be 
changed if the extension is a valid image file extension.
NOTE If the extension ".bmp" is used and the current :SAVE:IMAGe:FORMat is not BMP or BMP8, the format will be changed to BMP.


<a id="save-image-factors"></a>
### `:SAVE:IMAGe:FACTors`

Guide page: 438.

#### Guide page 438

438 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
23 :SAVE Commands
 
:SAVE:IMAGe:FACTors
 (see page 786)
Command Syntax :SAVE:IMAGe:FACTors <factors>
<factors> ::= {{OFF | 0} | {ON | 1}}
The :SAVE:IMAGe:FACTors command controls whether the oscilloscope factors are 
output along with the image.
Query Syntax :SAVE:IMAGe:FACTors?
The :SAVE:IMAGe:FACTors? query returns a flag indicating whether oscilloscope 
factors are output along with the image.
Return Format <factors><NL>
<factors> ::= {0 | 1}
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:IMAGe[:STARt]" on page 437
??":SAVE:IMAGe:FORMat" on page 439
??":SAVE:IMAGe:INKSaver" on page 440
??":SAVE:IMAGe:PALette" on page 441
NOTE Factors are written to a separate file with the same path and base name but with the ".txt" extension.


<a id="save-image-format"></a>
### `:SAVE:IMAGe:FORMat`

Guide page: 439.

#### Guide page 439

:SAVE Commands 23
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 439
 
:SAVE:IMAGe:FORMat
 (see page 786)
Command Syntax :SAVE:IMAGe:FORMat <format>
<format> ::= {{BMP | BMP24bit} | BMP8bit | PNG}
The :SAVE:IMAGe:FORMat command sets the image format type.
Query Syntax :SAVE:IMAGe:FORMat?
The :SAVE:IMAGe:FORMat? query returns the selected image format type.
Return Format <format><NL>
<format> ::= {BMP | BMP8 | PNG | NONE}
When NONE is returned, it indicates that a waveform data file format is currently 
selected.
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:IMAGe[:STARt]" on page 437
??":SAVE:IMAGe:FACTors" on page 438
??":SAVE:IMAGe:INKSaver" on page 440
??":SAVE:IMAGe:PALette" on page 441
??":SAVE:WAVeform:FORMat" on page 447


<a id="save-image-inksaver"></a>
### `:SAVE:IMAGe:INKSaver`

Guide page: 440.

#### Guide page 440

440 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
23 :SAVE Commands
 
:SAVE:IMAGe:INKSaver
 (see page 786)
Command Syntax :SAVE:IMAGe:INKSaver <value>
<value> ::= {{OFF | 0} | {ON | 1}}
The :SAVE:IMAGe:INKSaver command controls whether the graticule colors are 
inverted or not.
Query Syntax :SAVE:IMAGe:INKSaver?
The :SAVE:IMAGe:INKSaver? query returns a flag indicating whether graticule 
colors are inverted or not.
Return Format <value><NL>
<value> ::= {0 | 1}
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:IMAGe[:STARt]" on page 437
??":SAVE:IMAGe:FACTors" on page 438
??":SAVE:IMAGe:FORMat" on page 439
??":SAVE:IMAGe:PALette" on page 441


<a id="save-image-palette"></a>
### `:SAVE:IMAGe:PALette`

Guide page: 441.

#### Guide page 441

:SAVE Commands 23
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 441
 
:SAVE:IMAGe:PALette
 (see page 786)
Command Syntax :SAVE:IMAGe:PALette <palette>
<palette> ::= {COLor | GRAYscale}
The :SAVE:IMAGe:PALette command sets the image palette color.
Query Syntax :SAVE:IMAGe:PALette?
The :SAVE:IMAGe:PALette? query returns the selected image palette color.
Return Format <palette><NL>
<palette> ::= {COL | GRAY}
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:IMAGe[:STARt]" on page 437
??":SAVE:IMAGe:FACTors" on page 438
??":SAVE:IMAGe:FORMat" on page 439
??":SAVE:IMAGe:INKSaver" on page 440


<a id="save-mask-start"></a>
### `:SAVE:MASK[:STARt]`

Guide page: 442.

#### Guide page 442

442 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
23 :SAVE Commands
 
:SAVE:MASK[:STARt]
 (see page 786)
Command Syntax :SAVE:MASK[:STARt] [<file_spec>]
<file_spec> ::= {<internal_loc> | <file_name>}
<internal_loc> ::= 0-3; an integer in NR1 format
<file_name> ::= quoted ASCII string
The :SAVE:MASK[:STARt] command saves a mask.
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:FILename" on page 436
??":RECall:MASK[:STARt]" on page 428
??":MTESt:DATA" on page 406
NOTE If a file extension is provided as part of a specified <file_name>, it must be ".msk".


<a id="save-multi-start"></a>
### `:SAVE:MULTi[:STARt]`

Guide page: 443.

#### Guide page 443

:SAVE Commands 23
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 443
 
:SAVE:MULTi[:STARt]
 (see page 786)
Command Syntax :SAVE:MULTi[:STARt] [<file_name>]
<file_name> ::= quoted ASCII string
The :SAVE:MULTi[:STARt] command saves multi-channel waveform data to a file. 
This file can be opened by the N8900A InfiniiView oscilloscope analysis software.
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:FILename" on page 436
??":SAVE:PWD" on page 444
NOTE If a file extension is provided as part of a specified <file_name>, it must be ".h5".


<a id="save-pwd"></a>
### `:SAVE:PWD`

Guide page: 444.

#### Guide page 444

444 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
23 :SAVE Commands
 
:SAVE:PWD
 (see page 786)
Command Syntax :SAVE:PWD <path_name>
<path_name> ::= quoted ASCII string
The :SAVE:PWD command sets the present working directory for save operations.
Query Syntax :SAVE:PWD?
The :SAVE:PWD? query returns the currently set working directory for save 
operations.
Return Format <path_name><NL>
<path_name> ::= quoted ASCII string
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:FILename" on page 436
??":RECall:PWD" on page 429


<a id="save-setup-start"></a>
### `:SAVE:SETup[:STARt]`

Guide page: 445.

#### Guide page 445

:SAVE Commands 23
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 445
 
:SAVE:SETup[:STARt]
 (see page 786)
Command Syntax :SAVE:SETup[:STARt] [<file_spec>]
<file_spec> ::= {<internal_loc> | <file_name>}
<internal_loc> ::= 0-9; an integer in NR1 format
<file_name> ::= quoted ASCII string
The :SAVE:SETup[:STARt] command saves an oscilloscope setup.
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:FILename" on page 436
??":RECall:SETup[:STARt]" on page 430
NOTE If a file extension is provided as part of a specified <file_name>, it must be ".scp".


<a id="save-waveform-start"></a>
### `:SAVE:WAVeform[:STARt]`

Guide page: 446.

#### Guide page 446

446 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
23 :SAVE Commands
 
:SAVE:WAVeform[:STARt]
 (see page 786)
Command Syntax :SAVE:WAVeform[:STARt] [<file_name>]
<file_name> ::= quoted ASCII string
The :SAVE:WAVeform[:STARt] command saves oscilloscope waveform data to a 
file.
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:WAVeform:FORMat" on page 447
??":SAVE:WAVeform:LENGth" on page 448
??":SAVE:FILename" on page 436
??":RECall:SETup[:STARt]" on page 430
NOTE Be sure to set the :SAVE:WAVeform:FORMat before saving waveform data. If the format is NONE, the save waveform command will not succeed.
NOTE If a file extension is provided as part of a specified <file_name>, and it does not match the extension expected by the format specified in :SAVE:WAVeform:FORMat, the format will be 
changed if the extension is a valid waveform file extension.


<a id="save-waveform-format"></a>
### `:SAVE:WAVeform:FORMat`

Guide page: 447.

#### Guide page 447

:SAVE Commands 23
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 447
 
:SAVE:WAVeform:FORMat
 (see page 786)
Command Syntax :SAVE:WAVeform:FORMat <format>
<format> ::= {ASCiixy | CSV | BINary}
The :SAVE:WAVeform:FORMat command sets the waveform data format type:
??ASCiixy ??creates comma-separated value files for each analog channel that is 
displayed (turned on). The proper file extension for this format is ".csv".
??CSV ??creates one comma-separated value file that contains information for all 
analog channels that are displayed (turned on). The proper file extension for 
this format is ".csv".
??BINary ??creates an oscilloscope binary data format file. See the User's Guide 
for a description of this format. The proper file extension for this format is ".bin".
Query Syntax :SAVE:WAVeform:FORMat?
The :SAVE:WAVeform:FORMat? query returns the selected waveform data format 
type.
Return Format <format><NL>
<format> ::= {ASC | CSV | BIN | NONE}
When NONE is returned, it indicates that an image file format is currently selected.
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:WAVeform[:STARt]" on page 446
??":SAVE:WAVeform:LENGth" on page 448
??":SAVE:IMAGe:FORMat" on page 439


<a id="save-waveform-length"></a>
### `:SAVE:WAVeform:LENGth`

Guide page: 448.

#### Guide page 448

448 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
23 :SAVE Commands
 
:SAVE:WAVeform:LENGth
 (see page 786)
Command Syntax :SAVE:WAVeform:LENGth <length>
<length> ::= 100 to max. length; an integer in NR1 format
When the :SAVE:WAVeform:LENGth:MAX setting is OFF, the 
:SAVE:WAVeform:LENGth command sets the waveform data length (that is, the 
number of points saved).
When the :SAVE:WAVeform:LENGth:MAX setting is ON, the 
:SAVE:WAVeform:LENGth setting has no effect.
Query Syntax :SAVE:WAVeform:LENGth?
The :SAVE:WAVeform:LENGth? query returns the current waveform data length 
setting.
Return Format <length><NL>
<length> ::= 100 to max. length; an integer in NR1 format
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:WAVeform:LENGth:MAX" on page 449
??":SAVE:WAVeform[:STARt]" on page 446
??":WAVeform:POINts" on page 633
??":SAVE:WAVeform:FORMat" on page 447


<a id="save-waveform-length-max"></a>
### `:SAVE:WAVeform:LENGth:MAX`

Guide page: 449.

#### Guide page 449

:SAVE Commands 23
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 449
 
:SAVE:WAVeform:LENGth:MAX
 (see page 786)
Command Syntax :SAVE:WAVeform:LENGth:MAX <setting>
<setting> ::= {{OFF | 0} | {ON | 1}}
The :SAVE:WAVeform:LENGth:MAX command specifies whether maximum 
number of waveform data points is saved.
When OFF, the :SAVE:WAVeform:LENGth command specifies the number of 
waveform data points saved.
Query Syntax :SAVE:WAVeform:LENGth:MAX?
The :SAVE:WAVeform:LENGth:MAX? query returns the current setting.
Return Format <setting><NL>
<setting> ::= {0 | 1}
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:WAVeform[:STARt]" on page 446
??":SAVE:WAVeform:LENGth" on page 448


<a id="save-waveform-segmented"></a>
### `:SAVE:WAVeform:SEGMented`

Guide page: 450.

#### Guide page 450

450 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
23 :SAVE Commands
 
:SAVE:WAVeform:SEGMented
 (see page 786)
Command Syntax :SAVE:WAVeform:SEGMented <option>
<option> ::= {ALL | CURRent}
When segmented memory is used for acquisitions, the 
:SAVE:WAVeform:SEGMented command specifies which segments are included 
when the waveform is saved:
??ALL ??all acquired segments are saved.
??CURRent ??only the currently selected segment is saved.
Query Syntax :SAVE:WAVeform:SEGMented?
The :SAVE:WAVeform:SEGMented? query returns the current segmented 
waveform save option setting.
Return Format <option><NL>
<option> ::= {ALL | CURR}
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:WAVeform[:STARt]" on page 446
??":SAVE:WAVeform:FORMat" on page 447
??":SAVE:WAVeform:LENGth" on page 448


<a id="save-wmemory-source"></a>
### `:SAVE:WMEMory:SOURce`

Guide page: 451.

#### Guide page 451

:SAVE Commands 23
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 451
 
:SAVE:WMEMory:SOURce
 (see page 786)
Command Syntax :SAVE:WMEMory:SOURce <source>
<source> ::= {CHANnel<n> | FUNCtion | MATH | WMEMory<r>}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= {1 | 2}
The :SAVE:WMEMory:SOURce command selects the source to be saved as a 
reference waveform file.
Query Syntax :SAVE:WMEMory:SOURce?
The :SAVE:WMEMory:SOURce? query returns the source to be saved as a 
reference waveform file.
Return Format <source><NL>
<source> ::= {CHAN<n> | FUNC | WMEM<r> | NONE}
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:WMEMory[:STARt]" on page 452
??":RECall:WMEMory<r>[:STARt]" on page 431
NOTE Only ADD or SUBtract math operations can be saved as reference waveforms.
NOTE MATH is an alias for FUNCtion. The query will return FUNC if the source is FUNCtion or MATH.


<a id="save-wmemory-start"></a>
### `:SAVE:WMEMory[:STARt]`

Guide page: 452.

#### Guide page 452

452 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
23 :SAVE Commands
 
:SAVE:WMEMory[:STARt]
 (see page 786)
Command Syntax :SAVE:WMEMory[:STARt] [<file_name>]
<file_name> ::= quoted ASCII string
The :SAVE:WMEMory[:STARt] command saves oscilloscope waveform data to a 
reference waveform file.
See Also ??"Introduction to :SAVE Commands" on page 434
??":SAVE:WMEMory:SOURce" on page 451
??":RECall:WMEMory<r>[:STARt]" on page 431
NOTE If a file extension is provided as part of a specified <file_name>, it must be ".h5".

#### Guide page 453

453
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
24 :SBUS<n> Commands
Control the modes and parameters for each serial bus decode/trigger type. See:
??"Introduction to :SBUS<n> Commands" on page 453
??"General :SBUS<n> Commands" on page 455
??":SBUS<n>:CAN Commands" on page 458
??":SBUS<n>:IIC Commands" on page 475
??":SBUS<n>:LIN Commands" on page 485
??":SBUS<n>:SPI Commands" on page 499
??":SBUS<n>:UART Commands" on page 515
Introduction to
:SBUS<n>
Commands
The :SBUS subsystem commands control the serial decode bus viewing, mode, 
and other options.
The following serial bus decode/trigger types are available (see ":TRIGger:MODE" 
on page 582).
??CAN (Controller Area Network) triggering??will trigger on CAN version 2.0A and 
2.0B signals. Setup consists of connecting the oscilloscope to a CAN signal. 
Baud rate, signal source, and signal polarity, and type of data to trigger on can 
be specified. You can trigger on CAN data and identifier patterns and you can 
set the bit sample point.
??IIC (Inter-IC bus) triggering??consists of connecting the oscilloscope to the serial 
data (SDA) line and the serial clock (SCL) line, then triggering on a stop/start 
condition, a restart, a missing acknowledge, or on a read/write frame with a 
specific device address and data value.
??LIN (Local Interconnect Network) triggering??will trigger on LIN sync break at the 
beginning of a message frame.You can trigger on Sync Break, Frame IDs, or 
Frame IDs and Data.
NOTE These commands are only valid on oscilloscope models when a serial decode option has been licensed. The CAN, LIN, and SPI serial decode and triggering options are available on the 
DSOX1000-Series oscilloscope models only.

#### Guide page 454

454 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
??SPI (Serial Peripheral Interface) triggering??consists of connecting the oscilloscope 
to a clock, data (MOSI or MISO), and framing signal. You can then trigger on a 
data pattern during a specific framing period. The serial data string can be 
specified to be from 4 to 64 bits long.
??UART/RS-232 triggering (with Option 232) ??lets you trigger on RS-232 serial 
data.
Reporting the Setup
Use :SBUS<n>? to query setup information for the :SBUS<n> subsystem.
Return Format
The following is a sample response from the :SBUS1? query. In this case, the query 
was issued following a *RST command.
:SBUS1:DISP 0;MODE IIC;:SBUS1:IIC:ASIZ BIT7;:SBUS1:IIC:TRIG:TYPE
STAR;QUAL EQU;:SBUS1:IIC:SOUR:CLOC CHAN1;DATA
CHAN2;:SBUS1:IIC:TRIG:PATT:ADDR -1;DATA -1;DATA2 -1

#### Guide page 455

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 455
 
General :SBUS<n> Commands
Table 69 General :SBUS<n> Commands Summary
Command Query Options and Query Returns
:SBUS<n>:DISPlay {{0 
| OFF} | {1 | ON}} 
(see page 456)
:SBUS<n>:DISPlay? 
(see page 456)
{0 | 1}
:SBUS<n>:MODE <mode> 
(see page 457)
:SBUS<n>:MODE? (see 
page 457)
<mode> ::= {CAN | IIC | LIN | SPI 
| UART}


<a id="sbus-n-display"></a>
### `:SBUS<n>:DISPlay`

Guide page: 456.

#### Guide page 456

456 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:DISPlay
 (see page 786)
Command Syntax :SBUS<n>:DISPlay <display>
<display> ::= {{1 | ON} | {0 | OFF}}
The :SBUS<n>:DISPlay command turns displaying of the serial decode bus on or 
off.
Query Syntax :SBUS<n>:DISPlay?
The :SBUS<n>:DISPlay? query returns the current display setting of the serial 
decode bus.
Return Format <display><NL>
<display> ::= {0 | 1}
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :SBUS<n> Commands" on page 453
??":CHANnel<n>:DISPlay" on page 207
??":VIEW" on page 165
??":BLANk" on page 142
??":STATus" on page 162
NOTE This command is only valid when a serial decode option has been licensed.


<a id="sbus-n-mode"></a>
### `:SBUS<n>:MODE`

Guide page: 457.

#### Guide page 457

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 457
 
:SBUS<n>:MODE
 (see page 786)
Command Syntax :SBUS<n>:MODE <mode>
<mode> ::= {CAN | IIC | LIN | SPI | UART}
The :SBUS<n>:MODE command determines the decode mode for the serial bus.
Query Syntax :SBUS<n>:MODE?
The :SBUS<n>:MODE? query returns the current serial bus decode mode setting.
Return Format <mode><NL>
<mode> ::= {CAN | IIC | LIN | SPI | UART | NONE}
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:CAN Commands" on page 458
??":SBUS<n>:IIC Commands" on page 475
??":SBUS<n>:LIN Commands" on page 485
??":SBUS<n>:SPI Commands" on page 499
??":SBUS<n>:UART Commands" on page 515
NOTE This command is only valid when a serial decode option has been licensed. The CAN, LIN, and SPI serial decode and triggering options are available on the DSOX1000-Series oscilloscope 
models.


<a id="sbus-n-can-commands"></a>
### `:SBUS<n>:CAN Commands`

Guide page: 458.

#### Guide page 458

458 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:CAN Commands
NOTE These commands are valid on DSOX1000-Series oscilloscopes when the automotive CAN and LIN serial decode license (AUTO) is enabled.
Table 70 :SBUS<n>:CAN Commands Summary
Command Query Options and Query Returns
n/a :SBUS<n>:CAN:COUNt:ER
Ror? (see page 460)
<frame_count> ::= integer in NR1 
format
n/a :SBUS<n>:CAN:COUNt:OV
ERload? (see page 461)
<frame_count> ::= integer in NR1 
format
:SBUS<n>:CAN:COUNt:RE
Set (see page 462)
n/a n/a
n/a :SBUS<n>:CAN:COUNt:TO
Tal? (see page 463)
<frame_count> ::= integer in NR1 
format
n/a :SBUS<n>:CAN:COUNt:UT
ILization? (see 
page 464)
<percent> ::= floating-point in 
NR3 format
:SBUS<n>:CAN:SAMPlepo
int <value> (see 
page 465)
:SBUS<n>:CAN:SAMPlepo
int? (see page 465)
<value> ::= {60 | 62.5 | 68 | 70 
| 75 | 80 | 87.5} in NR3 format
:SBUS<n>:CAN:SIGNal:B
AUDrate <baudrate> 
(see page 466)
:SBUS<n>:CAN:SIGNal:B
AUDrate? (see 
page 466)
<baudrate> ::= integer from 10000 
to 4000000 in 100 b/s increments, 
or 5000000
:SBUS<n>:CAN:SIGNal:D
EFinition <value> 
(see page 467)
:SBUS<n>:CAN:SIGNal:D
EFinition? (see 
page 467)
<value> ::= {CANH | CANL | RX | 
TX | DIFFerential | DIFL | DIFH}
:SBUS<n>:CAN:SOURce 
<source> (see 
page 468)
:SBUS<n>:CAN:SOURce? 
(see page 468)
<source> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:SBUS<n>:CAN:TRIGger 
<condition> (see 
page 469)
:SBUS<n>:CAN:TRIGger? 
(see page 470)
<condition> ::= {SOF | DATA | 
ERRor | IDData | IDEither | 
IDRemote | ALLerrors | OVERload | 
ACKerror}
:SBUS<n>:CAN:TRIGger:
PATTern:DATA <string> 
(see page 471)
:SBUS<n>:CAN:TRIGger:
PATTern:DATA? (see 
page 471)
<string> ::= "nn...n" where n ::= 
{0 | 1 | X | $}
<string ::= "0xnn...n" where n 
::= {0,..,9 | A,..,F | X | $}

#### Guide page 459

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 459
 
:SBUS<n>:CAN:TRIGger:
PATTern:DATA:LENGth 
<length> (see 
page 472)
:SBUS<n>:CAN:TRIGger:
PATTern:DATA:LENGth? 
(see page 472)
<length> ::= integer from 1 to 8 
in NR1 format
:SBUS<n>:CAN:TRIGger:
PATTern:ID <string> 
(see page 473)
:SBUS<n>:CAN:TRIGger:
PATTern:ID? (see 
page 473)
<string> ::= "nn...n" where n ::= 
{0 | 1 | X | $}
<string ::= "0xnn...n" where n 
::= {0,..,9 | A,..,F | X | $}
:SBUS<n>:CAN:TRIGger:
PATTern:ID:MODE 
<value> (see page 474)
:SBUS<n>:CAN:TRIGger:
PATTern:ID:MODE? (see 
page 474)
<value> ::= {STANdard | EXTended}
Table 70 :SBUS<n>:CAN Commands Summary (continued)
Command Query Options and Query Returns


<a id="sbus-n-can-count-error"></a>
### `:SBUS<n>:CAN:COUNt:ERRor`

Guide page: 460.

#### Guide page 460

460 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:CAN:COUNt:ERRor
 (see page 786)
Query Syntax :SBUS<n>:CAN:COUNt:ERRor?
Returns the error frame count.
Return Format <frame_count><NL>
<frame_count> ::= integer in NR1 format
Errors ??"-241, Hardware missing" on page 747
See Also ??":SBUS<n>:CAN:COUNt:RESet" on page 462
??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN Commands" on page 458


<a id="sbus-n-can-count-overload"></a>
### `:SBUS<n>:CAN:COUNt:OVERload`

Guide page: 461.

#### Guide page 461

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 461
 
:SBUS<n>:CAN:COUNt:OVERload
 (see page 786)
Query Syntax :SBUS<n>:CAN:COUNt:OVERload?
Returns the overload frame count.
Return Format <frame_count><NL>
<frame_count> ::= integer in NR1 format
Errors ??"-241, Hardware missing" on page 747
See Also ??":SBUS<n>:CAN:COUNt:RESet" on page 462
??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN Commands" on page 458


<a id="sbus-n-can-count-reset"></a>
### `:SBUS<n>:CAN:COUNt:RESet`

Guide page: 462.

#### Guide page 462

462 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:CAN:COUNt:RESet
 (see page 786)
Command Syntax :SBUS<n>:CAN:COUNt:RESet
Resets the frame counters.
Errors ??"-241, Hardware missing" on page 747
See Also ??":SBUS<n>:CAN:COUNt:ERRor" on page 460
??":SBUS<n>:CAN:COUNt:OVERload" on page 461
??":SBUS<n>:CAN:COUNt:TOTal" on page 463
??":SBUS<n>:CAN:COUNt:UTILization" on page 464
??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN Commands" on page 458


<a id="sbus-n-can-count-total"></a>
### `:SBUS<n>:CAN:COUNt:TOTal`

Guide page: 463.

#### Guide page 463

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 463
 
:SBUS<n>:CAN:COUNt:TOTal
 (see page 786)
Query Syntax :SBUS<n>:CAN:COUNt:TOTal?
Returns the total frame count.
Return Format <frame_count><NL>
<frame_count> ::= integer in NR1 format
Errors ??"-241, Hardware missing" on page 747
See Also ??":SBUS<n>:CAN:COUNt:RESet" on page 462
??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN Commands" on page 458


<a id="sbus-n-can-count-utilization"></a>
### `:SBUS<n>:CAN:COUNt:UTILization`

Guide page: 464.

#### Guide page 464

464 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:CAN:COUNt:UTILization
 (see page 786)
Query Syntax :SBUS<n>:CAN:COUNt:UTILization?
Returns the percent utilization.
Return Format <percent><NL>
<percent> ::= floating-point in NR3 format
Errors ??"-241, Hardware missing" on page 747
See Also ??":SBUS<n>:CAN:COUNt:RESet" on page 462
??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN Commands" on page 458


<a id="sbus-n-can-samplepoint"></a>
### `:SBUS<n>:CAN:SAMPlepoint`

Guide page: 465.

#### Guide page 465

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 465
 
:SBUS<n>:CAN:SAMPlepoint
 (see page 786)
Command Syntax :SBUS<n>:CAN:SAMPlepoint <value>
<value><NL>
<value> ::= {60 | 62.5 | 68 | 70 | 75 | 80 | 87.5} in NR3 format
The :SBUS<n>:CAN:SAMPlepoint command sets the point during the bit time 
where the bit level is sampled to determine whether the bit is dominant or 
recessive. The sample point represents the percentage of time between the 
beginning of the bit time to the end of the bit time.
Query Syntax :SBUS<n>:CAN:SAMPlepoint?
The :SBUS<n>:CAN:SAMPlepoint? query returns the current CAN sample point 
setting.
Return Format <value><NL>
<value> ::= {60 | 62.5 | 68 | 70 | 75 | 80 | 87.5} in NR3 format
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN:TRIGger" on page 469


<a id="sbus-n-can-signal-baudrate"></a>
### `:SBUS<n>:CAN:SIGNal:BAUDrate`

Guide page: 466.

#### Guide page 466

466 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:CAN:SIGNal:BAUDrate
 (see page 786)
Command Syntax :SBUS<n>:CAN:SIGNal:BAUDrate <baudrate>
<baudrate> ::= integer from 10000 to 4000000 in 100 b/s increments,
or 5000000
The :SBUS<n>:CAN:SIGNal:BAUDrate command sets the standard baud rate of 
the CAN signal from 10 kb/s to 4 Mb/s in 100 b/s increments. If you enter a baud 
rate that is not divisible by 100 b/s, the baud rate is set to the nearest baud rate 
divisible by 100 b/s.
You can also set the baud rate of the CAN signal to 5 Mb/s. Fractional baud rates 
between 4 Mb/s and 5 Mb/s are not allowed.
If the baud rate you select does not match the system baud rate, false triggers 
may occur.
Query Syntax :SBUS<n>:CAN:SIGNal:BAUDrate?
The :SBUS<n>:CAN:SIGNal:BAUDrate? query returns the current CAN baud rate 
setting.
Return Format <baudrate><NL>
<baudrate> ::= integer from 10000 to 4000000 in 100 b/s increments,
or 5000000
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN:TRIGger" on page 469
??":SBUS<n>:CAN:SIGNal:DEFinition" on page 467
??":SBUS<n>:CAN:SOURce" on page 468


<a id="sbus-n-can-signal-definition"></a>
### `:SBUS<n>:CAN:SIGNal:DEFinition`

Guide page: 467.

#### Guide page 467

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 467
 
:SBUS<n>:CAN:SIGNal:DEFinition
 (see page 786)
Command Syntax :SBUS<n>:CAN:SIGNal:DEFinition <value>
<value> ::= {CANH | CANL | RX | TX | DIFFerential | DIFL | DIFH}
The :SBUS<n>:CAN:SIGNal:DEFinition command sets the CAN signal type when 
:SBUS<n>:CAN:TRIGger is set to SOF (start of frame). These signals can be set to:
Dominant high signals:
??CANH ??the actual CAN_H differential bus signal.
??DIFH ??the CAN differential (H-L) bus signal connected to an analog source 
channel using a differential probe.
Dominant low signals:
??CANL ??the actual CAN_L differential bus signal.
??RX ??the Receive signal from the CAN bus transceiver.
??TX ??the Transmit signal to the CAN bus transceiver.
??DIFL ??the CAN differential (L-H) bus signal connected to an analog source 
channel using a differential probe.
??DIFFerential ??the CAN differential bus signal connected to an analog source 
channel using a differential probe. This is the same as DIFL.
Query Syntax :SBUS<n>:CAN:SIGNal:DEFinition?
The :SBUS<n>:CAN:SIGNal:DEFinition? query returns the current CAN signal type.
Return Format <value><NL>
<value> ::= {CANH | CANL | RX | TX | DIFL | DIFH}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN:SIGNal:BAUDrate" on page 466
??":SBUS<n>:CAN:SOURce" on page 468
??":SBUS<n>:CAN:TRIGger" on page 469


<a id="sbus-n-can-source"></a>
### `:SBUS<n>:CAN:SOURce`

Guide page: 468.

#### Guide page 468

468 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:CAN:SOURce
 (see page 786)
Command Syntax :SBUS<n>:CAN:SOURce <source>
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :SBUS<n>:CAN:SOURce command sets the source for the CAN signal.
Query Syntax :SBUS<n>:CAN:SOURce?
The :SBUS<n>:CAN:SOURce? query returns the current source for the CAN signal.
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN:TRIGger" on page 469
??":SBUS<n>:CAN:SIGNal:DEFinition" on page 467


<a id="sbus-n-can-trigger"></a>
### `:SBUS<n>:CAN:TRIGger`

Guide page: 469.

#### Guide page 469

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 469
 
:SBUS<n>:CAN:TRIGger
 (see page 786)
Command Syntax :SBUS<n>:CAN:TRIGger <condition>
<condition> ::= {SOF | DATA | ERRor | IDData | IDEither | IDRemote |
ALLerrors | OVERload | ACKerror}
The :SBUS<n>:CAN:TRIGger command sets the CAN trigger on condition:
??SOF - will trigger on the Start of Frame (SOF) bit of a Data frame, Remote 
Transfer Request (RTR) frame, or an Overload frame.
??DATA - will trigger on CAN Data frames matching the specified Id, Data, and 
the DLC (Data length code).
??ERRor - will trigger on CAN Error frame.
??IDData - will trigger on CAN frames matching the specified Id of a Data frame.
??IDEither - will trigger on the specified Id, regardless if it is a Remote frame or a 
Data frame.
??IDRemote - will trigger on CAN frames matching the specified Id of a Remote 
frame.
??ALLerrors - will trigger on CAN active error frames and unknown bus 
conditions.
??OVERload - will trigger on CAN overload frames.
??ACKerror - will trigger on a data or remote frame acknowledge bit that is 
recessive.
The table below shows the programming parameter and the corresponding 
front-panel softkey selection:
Remote <condition> parameter Front-panel Trigger on: softkey selection 
(softkey text - softkey popup text)
SOF SOF - Start of Frame
DATA ID & Data - Data Frame ID and Data
ERRor Error - Error frame
IDData ID & ~RTR - Data Frame ID (~RTR)
IDEither ID - Remote or Data Frame ID
IDRemote ID & RTR - Remote Frame ID (RTR)
ALLerrors All Errors - All Errors
OVERload Overload - Overload Frame
ACKerror Ack Error - Acknowledge Error

#### Guide page 470

470 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
CAN Id specification is set by the :SBUS<n>:CAN:TRIGger:PATTern:ID 
and:SBUS<n>:CAN:TRIGger:PATTern:ID:MODE commands.
CAN Data specification is set by the :SBUS<n>:CAN:TRIGger:PATTern:DATA 
command.
CAN Data Length Code is set by the 
:SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth command.
Query Syntax :SBUS<n>:CAN:TRIGger?
The :SBUS<n>:CAN:TRIGger? query returns the current CAN trigger on condition.
Return Format <condition><NL>
<condition> ::= {SOF | DATA | ERR | IDD | IDE | IDR | ALL | OVER | ACK}
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN:TRIGger:PATTern:DATA" on page 471
??":SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth" on page 472
??":SBUS<n>:CAN:TRIGger:PATTern:ID" on page 473
??":SBUS<n>:CAN:TRIGger:PATTern:ID:MODE" on page 474
??":SBUS<n>:CAN:SIGNal:DEFinition" on page 467
??":SBUS<n>:CAN:SOURce" on page 468


<a id="sbus-n-can-trigger-pattern-data"></a>
### `:SBUS<n>:CAN:TRIGger:PATTern:DATA`

Guide page: 471.

#### Guide page 471

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 471
 
:SBUS<n>:CAN:TRIGger:PATTern:DATA
 (see page 786)
Command Syntax :SBUS<n>:CAN:TRIGger:PATTern:DATA <string>
<string> ::= "nn...n" where n ::= {0 |1|X|$}
<string ::= "0xnn...n" where n ::= {0,..,9 | A,..,F | X | $}
The :SBUS<n>:CAN:TRIGger:PATTern:DATA command defines the CAN data 
pattern resource according to the string parameter. This pattern, along with the 
data length (set by the :SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth command), 
control the data pattern searched for in each CAN message.
If the string parameter starts with "0x", it is a hexadecimal string made up of 
hexadecimal and X (don't care) characters; otherwise, it is a binary string made up 
of 0, 1, and X (don't care) characters.
Query Syntax :SBUS<n>:CAN:TRIGger:PATTern:DATA?
The :SBUS<n>:CAN:TRIGger:PATTern:DATA? query returns the current settings of 
the specified CAN data pattern resource in the binary string format.
Return Format <string><NL> in nondecimal format
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth" on page 472
??":SBUS<n>:CAN:TRIGger:PATTern:ID" on page 473
NOTE If more bits are sent for <string> than specified by the :SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth command, the most significant bits will be 
truncated. If the data length is changed after the <string> is programmed, the added or 
deleted bits will be added to or deleted from the least significant bits.


<a id="sbus-n-can-trigger-pattern-data-length"></a>
### `:SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth`

Guide page: 472.

#### Guide page 472

472 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth
 (see page 786)
Command Syntax :SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth <length>
<length> ::= integer from 1 to 8 in NR1 format
The :SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth command sets the number of 
8-bit bytes in the CAN data string. The number of bytes in the string can be 
anywhere from 1 bytes to 8 bytes (64 bits). The value for these bytes is set by the 
:SBUS<n>:CAN:TRIGger:PATTern:DATA command.
Query Syntax :SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth?
The :SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth? query returns the current 
CAN data pattern length setting.
Return Format <count><NL>
<count> ::= integer from 1 to 8 in NR1 format
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:CAN:TRIGger:PATTern:DATA" on page 471
??":SBUS<n>:CAN:SOURce" on page 468


<a id="sbus-n-can-trigger-pattern-id"></a>
### `:SBUS<n>:CAN:TRIGger:PATTern:ID`

Guide page: 473.

#### Guide page 473

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 473
 
:SBUS<n>:CAN:TRIGger:PATTern:ID
 (see page 786)
Command Syntax :SBUS<n>:CAN:TRIGger:PATTern:ID <string>
<string> ::= "nn...n" where n ::= {0 |1|X|$}
<string ::= "0xnn...n" where n ::= {0,..,9 | A,..,F | X | $}
The :SBUS<n>:CAN:TRIGger:PATTern:ID command defines the CAN identifier 
pattern resource according to the string parameter. This pattern, along with the 
identifier mode (set by the :SBUS<n>:CAN:TRIGger:PATTern:ID:MODE command), 
control the identifier pattern searched for in each CAN message.
If the string parameter starts with "0x", it is a hexadecimal string made up of 
hexadecimal and X (don't care) characters; otherwise, it is a binary string made up 
of 0, 1, and X (don't care) characters.
Query Syntax :SBUS<n>:CAN:TRIGger:PATTern:ID?
The :SBUS<n>:CAN:TRIGger:PATTern:ID? query returns the current settings of the 
specified CAN identifier pattern resource in the 29-bit binary string format.
Return Format <string><NL> in 29-bit binary string format
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:CAN:TRIGger:PATTern:ID:MODE" on page 474
??":SBUS<n>:CAN:TRIGger:PATTern:DATA" on page 471
NOTE The ID pattern resource string is always 29 bits. Only 11 of these bits are used when the :SBUS<n>:CAN:TRIGger:PATTern:ID:MODE is STANdard.
A string longer than 29 bits is truncated to 29 bits when setting the ID pattern resource.


<a id="sbus-n-can-trigger-pattern-id-mode"></a>
### `:SBUS<n>:CAN:TRIGger:PATTern:ID:MODE`

Guide page: 474.

#### Guide page 474

474 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:CAN:TRIGger:PATTern:ID:MODE
 (see page 786)
Command Syntax :SBUS<n>:CAN:TRIGger:PATTern:ID:MODE <value>
<value> ::= {STANdard | EXTended}
The :SBUS<n>:CAN:TRIGger:PATTern:ID:MODE command sets the CAN identifier 
mode. STANdard selects the standard 11-bit identifier. EXTended selects the 
extended 29-bit identifier. The CAN identifier is set by the 
:SBUS<n>:CAN:TRIGger:PATTern:ID command.
Query Syntax :SBUS<n>:CAN:TRIGger:PATTern:ID:MODE?
The :SBUS<n>:CAN:TRIGger:PATTern:ID:MODE? query returns the current setting 
of the CAN identifier mode.
Return Format <value><NL>
<value> ::= {STAN | EXT}
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:CAN:TRIGger:PATTern:DATA" on page 471
??":SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth" on page 472
??":SBUS<n>:CAN:TRIGger:PATTern:ID" on page 473


<a id="sbus-n-iic-commands"></a>
### `:SBUS<n>:IIC Commands`

Guide page: 475.

#### Guide page 475

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 475
 
:SBUS<n>:IIC Commands
NOTE These commands are valid when the low-speed IIC and SPI serial decode license (EMBD) is enabled.
Table 71 :SBUS<n>:IIC Commands Summary
Command Query Options and Query Returns
:SBUS<n>:IIC:ASIZe 
<size> (see page 476)
:SBUS<n>:IIC:ASIZe? 
(see page 476)
<size> ::= {BIT7 | BIT8}
:SBUS<n>:IIC[:SOURce]
:CLOCk <source> (see 
page 477)
:SBUS<n>:IIC[:SOURce]
:CLOCk? (see page 477)
<source> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:SBUS<n>:IIC[:SOURce]
:DATA <source> (see 
page 478)
:SBUS<n>:IIC[:SOURce]
:DATA? (see page 478)
<source> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:SBUS<n>:IIC:TRIGger:
PATTern:ADDRess 
<value> (see page 479)
:SBUS<n>:IIC:TRIGger:
PATTern:ADDRess? (see 
page 479)
<value> ::= integer or <string>
<string> ::= "0xnn" n ::= {0,..,9 
| A,..,F}
:SBUS<n>:IIC:TRIGger:
PATTern:DATA <value> 
(see page 480)
:SBUS<n>:IIC:TRIGger:
PATTern:DATA? (see 
page 480)
<value> ::= integer or <string>
<string> ::= "0xnn" n ::= {0,..,9 
| A,..,F}
:SBUS<n>:IIC:TRIGger:
PATTern:DATa2 <value> 
(see page 481)
:SBUS<n>:IIC:TRIGger:
PATTern:DATa2? (see 
page 481)
<value> ::= integer or <string>
<string> ::= "0xnn" n ::= {0,..,9 
| A,..,F}
:SBUS<n>:IIC:TRIGger:
QUALifier <value> 
(see page 482)
:SBUS<n>:IIC:TRIGger:
QUALifier? (see 
page 482)
<value> ::= {EQUal | NOTequal | 
LESSthan | GREaterthan}
:SBUS<n>:IIC:TRIGger[
:TYPE] <type> (see 
page 483)
:SBUS<n>:IIC:TRIGger[
:TYPE]? (see page 483)
<type> ::= {STARt | STOP | READ7 
| READEprom | WRITe7 | WRITe10 | 
NACKnowledge | ANACk | R7Data2 | 
W7Data2 | RESTart}


<a id="sbus-n-iic-asize"></a>
### `:SBUS<n>:IIC:ASIZe`

Guide page: 476.

#### Guide page 476

476 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:IIC:ASIZe
 (see page 786)
Command Syntax :SBUS<n>:IIC:ASIZe <size>
<size> ::= {BIT7 | BIT8}
The :SBUS<n>:IIC:ASIZe command determines whether the Read/Write bit is 
included as the LSB in the display of the IIC address field of the decode bus.
Query Syntax :SBUS<n>:IIC:ASIZe?
The :SBUS<n>:IIC:ASIZe? query returns the current IIC address width setting.
Return Format <mode><NL>
<mode> ::= {BIT7 | BIT8}
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:IIC Commands" on page 475


<a id="sbus-n-iic-source-clock"></a>
### `:SBUS<n>:IIC[:SOURce]:CLOCk`

Guide page: 477.

#### Guide page 477

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 477
 
:SBUS<n>:IIC[:SOURce]:CLOCk
 (see page 786)
Command Syntax :SBUS<n>:IIC[:SOURce]:CLOCk <source>
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :SBUS<n>:IIC[:SOURce]:CLOCk command sets the source for the IIC serial 
clock (SCL).
Query Syntax :SBUS<n>:IIC[:SOURce]:CLOCk?
The :SBUS<n>:IIC[:SOURce]:CLOCk? query returns the current source for the IIC 
serial clock.
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:IIC[:SOURce]:DATA" on page 478


<a id="sbus-n-iic-source-data"></a>
### `:SBUS<n>:IIC[:SOURce]:DATA`

Guide page: 478.

#### Guide page 478

478 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:IIC[:SOURce]:DATA
 (see page 786)
Command Syntax :SBUS<n>:IIC[:SOURce]:DATA <source>
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :SBUS<n>:IIC[:SOURce]:DATA command sets the source for IIC serial data 
(SDA).
Query Syntax :SBUS<n>:IIC[:SOURce]:DATA?
The :SBUS<n>:IIC[:SOURce]:DATA? query returns the current source for IIC serial 
data.
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:IIC[:SOURce]:CLOCk" on page 477


<a id="sbus-n-iic-trigger-pattern-address"></a>
### `:SBUS<n>:IIC:TRIGger:PATTern:ADDRess`

Guide page: 479.

#### Guide page 479

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 479
 
:SBUS<n>:IIC:TRIGger:PATTern:ADDRess
 (see page 786)
Command Syntax :SBUS<n>:IIC:TRIGger:PATTern:ADDRess <value>
<value> ::= integer or <string>
<string> ::= "0xnn" where n ::= {0,..,9 | A,..,F}
The :SBUS<n>:IIC:TRIGger:PATTern:ADDRess command sets the address for IIC 
data.The address can range from 0x00 to 0x7F (7-bit) or 0x3FF (10-bit) 
hexadecimal. Use the don't care address (-1 or 0xFFFFFFFF) to ignore the address 
value.
Query Syntax :SBUS<n>:IIC:TRIGger:PATTern:ADDRess?
The :SBUS<n>:IIC:TRIGger:PATTern:ADDRess? query returns the current address 
for IIC data.
Return Format <value><NL>
<value> ::= integer
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:IIC:TRIGger:PATTern:DATA" on page 480
??":SBUS<n>:IIC:TRIGger:PATTern:DATa2" on page 481
??":SBUS<n>:IIC:TRIGger[:TYPE]" on page 483


<a id="sbus-n-iic-trigger-pattern-data"></a>
### `:SBUS<n>:IIC:TRIGger:PATTern:DATA`

Guide page: 480.

#### Guide page 480

480 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:IIC:TRIGger:PATTern:DATA
 (see page 786)
Command Syntax :SBUS<n>:IIC:TRIGger:PATTern:DATA <value>
<value> ::= integer or <string>
<string> ::= "0xnn" where n ::= {0,..,9 | A,..,F}
The :SBUS<n>:IIC:TRIGger:PATTern:DATA command sets IIC data. The data value 
can range from 0x00 to 0x0FF (hexadecimal). Use the don't care data pattern (-1 
or 0xFFFFFFFF) to ignore the data value.
Query Syntax :SBUS<n>:IIC:TRIGger:PATTern:DATA?
The :SBUS<n>:IIC:TRIGger:PATTern:DATA? query returns the current pattern for IIC 
data.
Return Format <value><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:IIC:TRIGger:PATTern:ADDRess" on page 479
??":SBUS<n>:IIC:TRIGger:PATTern:DATa2" on page 481
??":SBUS<n>:IIC:TRIGger[:TYPE]" on page 483


<a id="sbus-n-iic-trigger-pattern-data2"></a>
### `:SBUS<n>:IIC:TRIGger:PATTern:DATa2`

Guide page: 481.

#### Guide page 481

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 481
 
:SBUS<n>:IIC:TRIGger:PATTern:DATa2
 (see page 786)
Command Syntax :SBUS<n>:IIC:TRIGger:PATTern:DATa2 <value>
<value> ::= integer or <string>
<string> ::= "0xnn" where n ::= {0,..,9 | A,..,F}
The :SBUS<n>:IIC:TRIGger:PATTern:DATa2 command sets IIC data 2. The data 
value can range from 0x00 to 0x0FF (hexadecimal). Use the don't care data pattern 
(-1 or 0xFFFFFFFF) to ignore the data value.
Query Syntax :SBUS<n>:IIC:TRIGger:PATTern:DATa2?
The :SBUS<n>:IIC:TRIGger:PATTern:DATa2? query returns the current pattern for 
IIC data 2.
Return Format <value><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:IIC:TRIGger:PATTern:ADDRess" on page 479
??":SBUS<n>:IIC:TRIGger:PATTern:DATA" on page 480
??":SBUS<n>:IIC:TRIGger[:TYPE]" on page 483


<a id="sbus-n-iic-trigger-qualifier"></a>
### `:SBUS<n>:IIC:TRIGger:QUALifier`

Guide page: 482.

#### Guide page 482

482 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:IIC:TRIGger:QUALifier
 (see page 786)
Command Syntax :SBUS<n>:IIC:TRIGger:QUALifier <value>
<value> ::= {EQUal | NOTequal | LESSthan | GREaterthan}
The :SBUS<n>:IIC:TRIGger:QUALifier command sets the IIC data qualifier when 
TRIGger:IIC:TRIGger[:TYPE] is set to READEprom.
Query Syntax :SBUS<n>:IIC:TRIGger:QUALifier?
The :SBUS<n>:IIC:TRIGger:QUALifier? query returns the current IIC data qualifier 
value.
Return Format <value><NL>
<value> ::= {EQUal | NOTequal | LESSthan | GREaterthan}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:IIC:TRIGger[:TYPE]" on page 483


<a id="sbus-n-iic-trigger-type"></a>
### `:SBUS<n>:IIC:TRIGger[:TYPE]`

Guide page: 483.

#### Guide page 483

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 483
 
:SBUS<n>:IIC:TRIGger[:TYPE]
 (see page 786)
Command Syntax :SBUS<n>:IIC:TRIGger[:TYPE] <value>
<value> ::= {STARt | STOP | READ7 | READEprom | WRITe7 | WRITe10
| NACKnowledge | ANACk | R7Data2 | W7Data2 | RESTart}
The :SBUS<n>:IIC:TRIGger[:TYPE] command sets the IIC trigger type:
??STARt ??Start condition.
??STOP ??Stop condition.
??READ7 ??7-bit address frame containing (Start:Address7:Read:Ack:Data). The 
value READ is also accepted for READ7.
??R7Data2 ??7-bit address frame containing 
(Start:Address7:Read:Ack:Data:Ack:Data2).
??READEprom ??EEPROM data read.
??WRITe7 ??7-bit address frame containing (Start:Address7:Write:Ack:Data). The 
value WRITe is also accepted for WRITe7.
??W7Data2 ??7-bit address frame containing 
(Start:Address7:Write:Ack:Data:Ack:Data2).
??WRITe10 ??10-bit address frame containing (Start:Address 
byte1:Write:Ack:Address byte 2:Data).
??NACKnowledge ??Missing acknowledge.
??ANACk ??Address with no acknowledge.
??RESTart ??Another start condition occurs before a stop condition.
Query Syntax :SBUS<n>:IIC:TRIGger[:TYPE]?
The :SBUS<n>:IIC:TRIGger[:TYPE]? query returns the current IIC trigger type value.
Return Format <value><NL>
<value> ::= {STAR | STOP | READ7 | READE | WRIT7 | WRIT10 | NACK | ANAC
| R7D2 | W7D2 | REST}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:IIC:TRIGger:PATTern:ADDRess" on page 479
??":SBUS<n>:IIC:TRIGger:PATTern:DATA" on page 480
NOTE The short form of READ7 (READ7), READEprom (READE), WRITe7 (WRIT7), and WRITe10 (WRIT10) do not follow the defined Long Form to Short Form Truncation Rules (see 
page 788).

#### Guide page 484

484 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
??":SBUS<n>:IIC:TRIGger:PATTern:DATa2" on page 481
??":SBUS<n>:IIC:TRIGger:QUALifier" on page 482
??"Long Form to Short Form Truncation Rules" on page 788


<a id="sbus-n-lin-commands"></a>
### `:SBUS<n>:LIN Commands`

Guide page: 485.

#### Guide page 485

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 485
 
:SBUS<n>:LIN Commands
NOTE These commands are valid on DSOX1000-Series oscilloscopes when the automotive CAN and LIN serial decode license (AUTO) is enabled.
Table 72 :SBUS<n>:LIN Commands Summary
Command Query Options and Query Returns
:SBUS<n>:LIN:PARity 
{{0 | OFF} | {1 | 
ON}} (see page 487)
:SBUS<n>:LIN:PARity? 
(see page 487)
{0 | 1}
:SBUS<n>:LIN:SAMPlepo
int <value> (see 
page 488)
:SBUS<n>:LIN:SAMPlepo
int? (see page 488)
<value> ::= {60 | 62.5 | 68 | 70 
| 75 | 80 | 87.5} in NR3 format
:SBUS<n>:LIN:SIGNal:B
AUDrate <baudrate> 
(see page 489)
:SBUS<n>:LIN:SIGNal:B
AUDrate? (see 
page 489)
<baudrate> ::= integer from 2400 
to 625000 in 100 b/s increments
:SBUS<n>:LIN:SOURce 
<source> (see 
page 490)
:SBUS<n>:LIN:SOURce? 
(see page 490)
<source> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:SBUS<n>:LIN:STANdard 
<std> (see page 491)
:SBUS<n>:LIN:STANdard
? (see page 491)
<std> ::= {LIN13 | LIN20}
:SBUS<n>:LIN:SYNCbrea
k <value> (see 
page 492)
:SBUS<n>:LIN:SYNCbrea
k? (see page 492)
<value> ::= integer = {11 | 12 | 
13}
:SBUS<n>:LIN:TRIGger 
<condition> (see 
page 493)
:SBUS<n>:LIN:TRIGger? 
(see page 493)
<condition> ::= {SYNCbreak | ID | 
DATA}
:SBUS<n>:LIN:TRIGger:
ID <value> (see 
page 494)
:SBUS<n>:LIN:TRIGger:
ID? (see page 494)
<value> ::= 7-bit integer in 
decimal, <nondecimal>, or 
<string> from 0-63 or 0x00-0x3f
<nondecimal> ::= #Hnn where n ::= 
{0,..,9 | A,..,F} for hexadecimal
<nondecimal> ::= #Bnn...n where n 
::= {0 | 1} for binary
<string> ::= "0xnn" where n ::= 
{0,..,9 | A,..,F} for hexadecimal

#### Guide page 486

486 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:LIN:TRIGger:
PATTern:DATA <string> 
(see page 495)
:SBUS<n>:LIN:TRIGger:
PATTern:DATA? (see 
page 495)
<string> ::= "n" where n ::= 
32-bit integer in unsigned 
decimal when <base> = DECimal
<string> ::= "nn...n" where n ::= 
{0 | 1 | X | $} when <base> = 
BINary
<string> ::= "0xnn...n" where n 
::= {0,..,9 | A,..,F | X | $} 
when <base> = HEX
:SBUS<n>:LIN:TRIGger:
PATTern:DATA:LENGth 
<length> (see 
page 497)
:SBUS<n>:LIN:TRIGger:
PATTern:DATA:LENGth? 
(see page 497)
<length> ::= integer from 1 to 8 
in NR1 format
:SBUS<n>:LIN:TRIGger:
PATTern:FORMat <base> 
(see page 498)
:SBUS<n>:LIN:TRIGger:
PATTern:FORMat? (see 
page 498)
<base> ::= {BINary | HEX | 
DECimal}
Table 72 :SBUS<n>:LIN Commands Summary (continued)
Command Query Options and Query Returns


<a id="sbus-n-lin-parity"></a>
### `:SBUS<n>:LIN:PARity`

Guide page: 487.

#### Guide page 487

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 487
 
:SBUS<n>:LIN:PARity
 (see page 786)
Command Syntax :SBUS<n>:LIN:PARity <display>
<display> ::= {{1 | ON} | {0 | OFF}}
The :SBUS<n>:LIN:PARity command determines whether the parity bits are 
included as the most significant bits (MSB) in the display of the Frame Id field in 
the LIN decode bus.
Query Syntax :SBUS<n>:LIN:PARity?
The :SBUS<n>:LIN:PARity? query returns the current LIN parity bits display setting 
of the serial decode bus.
Return Format <display><NL>
<display> ::= {0 | 1}
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:LIN Commands" on page 485


<a id="sbus-n-lin-samplepoint"></a>
### `:SBUS<n>:LIN:SAMPlepoint`

Guide page: 488.

#### Guide page 488

488 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:LIN:SAMPlepoint
 (see page 786)
Command Syntax :SBUS<n>:LIN:SAMPlepoint <value>
<value><NL>
<value> ::= {60 | 62.5 | 68 | 70 | 75 | 80 | 87.5} in NR3 format
The :SBUS<n>:LIN:SAMPlepoint command sets the point during the bit time 
where the bit level is sampled to determine whether the bit is dominant or 
recessive. The sample point represents the percentage of time between the 
beginning of the bit time to the end of the bit time.
Query Syntax :SBUS<n>:LIN:SAMPlepoint?
The :SBUS<n>:LIN:SAMPlepoint? query returns the current LIN sample point 
setting.
Return Format <value><NL>
<value> ::= {60 | 62.5 | 68 | 70 | 75 | 80 | 87.5} in NR3 format
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:LIN:TRIGger" on page 493
NOTE The sample point values are not limited by the baud rate.


<a id="sbus-n-lin-signal-baudrate"></a>
### `:SBUS<n>:LIN:SIGNal:BAUDrate`

Guide page: 489.

#### Guide page 489

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 489
 
:SBUS<n>:LIN:SIGNal:BAUDrate
 (see page 786)
Command Syntax :SBUS<n>:LIN:SIGNal:BAUDrate <baudrate>
<baudrate> ::= integer from 2400 to 625000 in 100 b/s increments
The :SBUS<n>:LIN:SIGNal:BAUDrate command sets the standard baud rate of the 
LIN signal from 2400 b/s to 625 kb/s in 100 b/s increments. If you enter a baud 
rate that is not divisible by 100 b/s, the baud rate is set to the nearest baud rate 
divisible by 100 b/s.
Query Syntax :SBUS<n>:LIN:SIGNal:BAUDrate?
The :SBUS<n>:LIN:SIGNal:BAUDrate? query returns the current LIN baud rate 
setting.
Return Format <baudrate><NL>
<baudrate> ::= integer from 2400 to 625000 in 100 b/s increments
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:LIN:TRIGger" on page 493
??":SBUS<n>:LIN:SOURce" on page 490


<a id="sbus-n-lin-source"></a>
### `:SBUS<n>:LIN:SOURce`

Guide page: 490.

#### Guide page 490

490 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:LIN:SOURce
 (see page 786)
Command Syntax :SBUS<n>:LIN:SOURce <source>
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :SBUS<n>:LIN:SOURce command sets the source for the LIN signal.
Query Syntax :SBUS<n>:LIN:SOURce?
The :SBUS<n>:LIN:SOURce? query returns the current source for the LIN signal.
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:LIN:TRIGger" on page 493


<a id="sbus-n-lin-standard"></a>
### `:SBUS<n>:LIN:STANdard`

Guide page: 491.

#### Guide page 491

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 491
 
:SBUS<n>:LIN:STANdard
 (see page 786)
Command Syntax :SBUS<n>:LIN:STANdard <std>
<std> ::= {LIN13 | LIN20}
The :SBUS<n>:LIN:STANdard command sets the LIN standard in effect for 
triggering and decoding to be LIN1.3 or LIN2.0.
Query Syntax :SBUS<n>:LIN:STANdard?
The :SBUS<n>:LIN:STANdard? query returns the current LIN standard setting.
Return Format <std><NL>
<std> ::= {LIN13 | LIN20}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:LIN:SOURce" on page 490


<a id="sbus-n-lin-syncbreak"></a>
### `:SBUS<n>:LIN:SYNCbreak`

Guide page: 492.

#### Guide page 492

492 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:LIN:SYNCbreak
 (see page 786)
Command Syntax :SBUS<n>:LIN:SYNCbreak <value>
<value> ::= integer = {11 | 12 | 13}
The :SBUS<n>:LIN:SYNCbreak command sets the length of the LIN sync break to 
be greater than or equal to 11, 12, or 13 clock lengths. The sync break is the idle 
period in the bus activity at the beginning of each packet that distinguishes one 
information packet from the previous one.
Query Syntax :SBUS<n>:LIN:SYNCbreak?
The :SBUS<n>:LIN:SYNCbreak? query returns the current LIN sync break setting.
Return Format <value><NL>
<value> ::= {11 | 12 | 13}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:LIN:SOURce" on page 490


<a id="sbus-n-lin-trigger"></a>
### `:SBUS<n>:LIN:TRIGger`

Guide page: 493.

#### Guide page 493

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 493
 
:SBUS<n>:LIN:TRIGger
 (see page 786)
Command Syntax :SBUS<n>:LIN:TRIGger <condition>
<condition> ::= {SYNCbreak | ID | DATA}
The :SBUS<n>:LIN:TRIGger command sets the LIN trigger condition to be:
?㏎YNCbreak ??Sync Break.
?＠D ??Frame ID.
Use the :SBUS<n>:LIN:TRIGger:ID command to specify the frame ID.
??DATA ??Frame ID and Data.
Use the :SBUS<n>:LIN:TRIGger:ID command to specify the frame ID.
Use the :SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth and 
:SBUS<n>:LIN:TRIGger:PATTern:DATA commands to specify the data string 
length and value.
Query Syntax :SBUS<n>:LIN:TRIGger?
The :SBUS<n>:LIN:TRIGger? query returns the current LIN trigger value.
Return Format <condition><NL>
<condition> ::= {SYNC | ID | DATA}
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:LIN:TRIGger:ID" on page 494
??":SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth" on page 497
??":SBUS<n>:LIN:TRIGger:PATTern:DATA" on page 495
??":SBUS<n>:LIN:SOURce" on page 490


<a id="sbus-n-lin-trigger-id"></a>
### `:SBUS<n>:LIN:TRIGger:ID`

Guide page: 494.

#### Guide page 494

494 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:LIN:TRIGger:ID
 (see page 786)
Command Syntax :SBUS<n>:LIN:TRIGger:ID <value>
<value> ::= 7-bit integer in decimal, <nondecimal>, or <string>
from 0-63 or 0x00-0x3f
<nondecimal> ::= #Hnn where n ::= {0,..,9 | A,..,F} for hexadecimal
<nondecimal> ::= #Bnn...n where n ::= {0 | 1} for binary
<string> ::= "0xnn" where n ::= {0,..,9 | A,..,F} for hexadecimal
The :SBUS<n>:LIN:TRIGger:ID command defines the LIN identifier searched for in 
each CAN message when the LIN trigger mode is set to frame ID.
Setting the ID to a value of "-1" results in "0xXX" which is equivalent to all IDs.
Query Syntax :SBUS<n>:LIN:TRIGger:ID?
The :SBUS<n>:LIN:TRIGger:ID? query returns the current LIN identifier setting.
Return Format <value><NL>
<value> ::= integer in decimal
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:LIN:TRIGger" on page 493
??":SBUS<n>:LIN:SOURce" on page 490


<a id="sbus-n-lin-trigger-pattern-data"></a>
### `:SBUS<n>:LIN:TRIGger:PATTern:DATA`

Guide page: 495.

#### Guide page 495

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 495
 
:SBUS<n>:LIN:TRIGger:PATTern:DATA
 (see page 786)
Command Syntax :SBUS<n>:LIN:TRIGger:PATTern:DATA <string>
<string> ::= "n" where n ::= 32-bit integer in unsigned decimal when
<base> = DECimal
<string> ::= "nn...n" where n ::= {0 |1|X|$}when
<base> = BINary
<string> ::= "0xnn...n" where n ::= {0,..,9 | A,..,F |X|$}when
<base> = HEX
The :SBUS<n>:LIN:TRIGger:PATTern:DATA command specifies the LIN trigger data 
pattern searched for in each LIN data field.
Set a <string> bit to "0" or "1" to set the corresponding bit in the data pattern to 
low or high, respectively.
Set a <string> bit to "X" to ignore (mask off) that bit in the data pattern.
Use the "$" character to indicate that the value of the corresponding bit will not be 
changed (the existing bit value is used).
When <base> = DECimal, the "X" and "$" characters cannot be entered. When 
queried, the "$" character is returned when any bits in the pattern have the value 
of "X" and <base> = DECimal. When any bits in a given nibble have the value of "X" 
and <base> = HEX, the "$" character is returned for the corresponding nibble.
Query Syntax :SBUS<n>:LIN:TRIGger:PATTern:DATA?
The :SBUS<n>:LIN:TRIGger:PATTern:DATA? query returns the currently specified 
LIN trigger data pattern.
Return Format <string><NL>
NOTE <base> is specified with the :SBUS<n>:LIN:TRIGger:PATTern:FORMat command. The default <base> is BINary.
NOTE The length of the trigger data value is determined by the :SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth command.
NOTE If more bits are sent for <string> than the specified trigger pattern data length, the most significant bits will be truncated. If the data length size is changed after the <string> is 
programmed, the added or deleted bits will be added to or deleted from the least significant 
bits.

#### Guide page 496

496 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:LIN:TRIGger:PATTern:FORMat" on page 498
??":SBUS<n>:LIN:TRIGger" on page 493
??":SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth" on page 497


<a id="sbus-n-lin-trigger-pattern-data-length"></a>
### `:SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth`

Guide page: 497.

#### Guide page 497

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 497
 
:SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth
 (see page 786)
Command Syntax :SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth <length>
<length> ::= integer from 1 to 8 in NR1 format
The :SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth command sets the number of 
8-bit bytes in the LIN data string. The number of bytes in the string can be 
anywhere from 1 bytes to 8 bytes (64 bits). The value for these bytes is set by the 
:SBUS<n>:LIN:TRIGger:PATTern:DATA command.
Query Syntax :SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth?
The :SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth? query returns the current LIN 
data pattern length setting.
Return Format <count><NL>
<count> ::= integer from 1 to 8 in NR1 format
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:LIN:TRIGger:PATTern:DATA" on page 495
??":SBUS<n>:LIN:SOURce" on page 490


<a id="sbus-n-lin-trigger-pattern-format"></a>
### `:SBUS<n>:LIN:TRIGger:PATTern:FORMat`

Guide page: 498.

#### Guide page 498

498 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:LIN:TRIGger:PATTern:FORMat
 (see page 786)
Command Syntax :SBUS<n>:LIN:TRIGger:PATTern:FORMat <base>
<base> ::= {BINary | HEX | DECimal}
The :SBUS<n>:LIN:TRIGger:PATTern:FORMat command sets the entry (and query) 
number base used by the :SBUS<n>:LIN:TRIGger:PATTern:DATA command. The 
default <base> is BINary.
Query Syntax :SBUS<n>:LIN:TRIGger:PATTern:FORMat?
The :SBUS<n>:LIN:TRIGger:PATTern:FORMat? query returns the currently set 
number base for LIN pattern data.
Return Format <base><NL>
<base> ::= {BIN | HEX | DEC}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:LIN:TRIGger:PATTern:DATA" on page 495
??":SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth" on page 497


<a id="sbus-n-spi-commands"></a>
### `:SBUS<n>:SPI Commands`

Guide page: 499.

#### Guide page 499

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 499
 
:SBUS<n>:SPI Commands
NOTE These commands are valid on DSOX1000-Series oscilloscopes when the low-speed IIC and SPI serial decode license (EMBD) is enabled.
Table 73 :SBUS<n>:SPI Commands Summary
Command Query Options and Query Returns
:SBUS<n>:SPI:BITorder 
<order> (see page 501)
:SBUS<n>:SPI:BITorder
? (see page 501)
<order> ::= {LSBFirst | MSBFirst}
:SBUS<n>:SPI:CLOCk:SL
OPe <slope> (see 
page 502)
:SBUS<n>:SPI:CLOCk:SL
OPe? (see page 502)
<slope> ::= {NEGative | POSitive}
:SBUS<n>:SPI:CLOCk:TI
Meout <time_value> 
(see page 503)
:SBUS<n>:SPI:CLOCk:TI
Meout? (see page 503)
<time_value> ::= time in seconds 
in NR3 format
:SBUS<n>:SPI:FRAMing 
<value> (see page 504)
:SBUS<n>:SPI:FRAMing? 
(see page 504)
<value> ::= {CHIPselect | 
{NCHipselect | NOTC} | TIMeout}
:SBUS<n>:SPI:SOURce:C
LOCk <source> (see 
page 505)
:SBUS<n>:SPI:SOURce:C
LOCk? (see page 505)
<value> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:SBUS<n>:SPI:SOURce:F
RAMe <source> (see 
page 506)
:SBUS<n>:SPI:SOURce:F
RAMe? (see page 506)
<value> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:SBUS<n>:SPI:SOURce:M
ISO <source> (see 
page 507)
:SBUS<n>:SPI:SOURce:M
ISO? (see page 507)
<value> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:SBUS<n>:SPI:SOURce:M
OSI <source> (see 
page 508)
:SBUS<n>:SPI:SOURce:M
OSI? (see page 508)
<value> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:SBUS<n>:SPI:TRIGger:
PATTern:MISO:DATA 
<string> (see 
page 509)
:SBUS<n>:SPI:TRIGger:
PATTern:MISO:DATA? 
(see page 509)
<string> ::= "nn...n" where n ::= 
{0 | 1 | X | $}
<string ::= "0xnn...n" where n 
::= {0,..,9 | A,..,F | X | $}
:SBUS<n>:SPI:TRIGger:
PATTern:MISO:WIDTh 
<width> (see page 510)
:SBUS<n>:SPI:TRIGger:
PATTern:MISO:WIDTh? 
(see page 510)
<width> ::= integer from 4 to 64 
in NR1 format

#### Guide page 500

500 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:SPI:TRIGger:
PATTern:MOSI:DATA 
<string> (see 
page 511)
:SBUS<n>:SPI:TRIGger:
PATTern:MOSI:DATA? 
(see page 511)
<string> ::= "nn...n" where n ::= 
{0 | 1 | X | $}
<string ::= "0xnn...n" where n 
::= {0,..,9 | A,..,F | X | $}
:SBUS<n>:SPI:TRIGger:
PATTern:MOSI:WIDTh 
<width> (see page 512)
:SBUS<n>:SPI:TRIGger:
PATTern:MOSI:WIDTh? 
(see page 512)
<width> ::= integer from 4 to 64 
in NR1 format
:SBUS<n>:SPI:TRIGger:
TYPE <value> (see 
page 513)
:SBUS<n>:SPI:TRIGger:
TYPE? (see page 513)
<value> ::= {MOSI | MISO}
:SBUS<n>:SPI:WIDTh 
<word_width> (see 
page 514)
:SBUS<n>:SPI:WIDTh? 
(see page 514)
<word_width> ::= integer 4-16 in 
NR1 format
Table 73 :SBUS<n>:SPI Commands Summary (continued)
Command Query Options and Query Returns


<a id="sbus-n-spi-bitorder"></a>
### `:SBUS<n>:SPI:BITorder`

Guide page: 501.

#### Guide page 501

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 501
 
:SBUS<n>:SPI:BITorder
 (see page 786)
Command Syntax :SBUS<n>:SPI:BITorder <order>
<order> ::= {LSBFirst | MSBFirst}
The :SBUS<n>:SPI:BITorder command selects the bit order, most significant bit 
first (MSB) or least significant bit first (LSB), used when displaying data in the 
serial decode waveform and in the Lister.
Query Syntax :SBUS<n>:SPI:BITorder?
The :SBUS<n>:SPI:BITorder? query returns the current SPI decode bit order.
Return Format <order><NL>
<order> ::= {LSBF | MSBF}
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:SPI Commands" on page 499


<a id="sbus-n-spi-clock-slope"></a>
### `:SBUS<n>:SPI:CLOCk:SLOPe`

Guide page: 502.

#### Guide page 502

502 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:SPI:CLOCk:SLOPe
 (see page 786)
Command Syntax :SBUS<n>:SPI:CLOCk:SLOPe <slope>
<slope> ::= {NEGative | POSitive}
The :SBUS<n>:SPI:CLOCk:SLOPe command specifies the rising edge (POSitive) or 
falling edge (NEGative) of the SPI clock source that will clock in the data.
Query Syntax :SBUS<n>:SPI:CLOCk:SLOPe?
The :SBUS<n>:SPI:CLOCk:SLOPe? query returns the current SPI clock source 
slope.
Return Format <slope><NL>
<slope> ::= {NEG | POS}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:CLOCk:TIMeout" on page 503
??":SBUS<n>:SPI:SOURce:CLOCk" on page 505


<a id="sbus-n-spi-clock-timeout"></a>
### `:SBUS<n>:SPI:CLOCk:TIMeout`

Guide page: 503.

#### Guide page 503

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 503
 
:SBUS<n>:SPI:CLOCk:TIMeout
 (see page 786)
Command Syntax :SBUS<n>:SPI:CLOCk:TIMeout <time_value>
<time_value> ::= time in seconds in NR3 format
The :SBUS<n>:SPI:CLOCk:TIMeout command sets the SPI signal clock timeout 
resource in seconds from 100 ns to 10 s when the :SBUS<n>:SPI:FRAMing 
command is set to TIMeout. The timer is used to frame a signal by a clock timeout.
Query Syntax :SBUS<n>:SPI:CLOCk:TIMeout?
The :SBUS<n>:SPI:CLOCk:TIMeout? query returns current SPI clock timeout 
setting.
Return Format <time value><NL>
<time_value> ::= time in seconds in NR3 format
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:CLOCk:SLOPe" on page 502
??":SBUS<n>:SPI:SOURce:CLOCk" on page 505
??":SBUS<n>:SPI:FRAMing" on page 504


<a id="sbus-n-spi-framing"></a>
### `:SBUS<n>:SPI:FRAMing`

Guide page: 504.

#### Guide page 504

504 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:SPI:FRAMing
 (see page 786)
Command Syntax :SBUS<n>:SPI:FRAMing <value>
<value> ::= {CHIPselect | {NCHipselect | NOTC} | TIMeout}
The :SBUS<n>:SPI:FRAMing command sets the SPI trigger framing value. If 
TIMeout is selected, the timeout value is set by the :SBUS<n>:SPI:CLOCk:TIMeout 
command.
Query Syntax :SBUS<n>:SPI:FRAMing?
The :SBUS<n>:SPI:FRAMing? query returns the current SPI framing value.
Return Format <value><NL>
<value> ::= {CHIP | NCH | TIM}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:SPI:CLOCk:TIMeout" on page 503
??":SBUS<n>:SPI:SOURce:FRAMe" on page 506
NOTE The NOTC value is deprecated. It is the same as NCHipselect.


<a id="sbus-n-spi-source-clock"></a>
### `:SBUS<n>:SPI:SOURce:CLOCk`

Guide page: 505.

#### Guide page 505

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 505
 
:SBUS<n>:SPI:SOURce:CLOCk
 (see page 786)
Command Syntax :SBUS<n>:SPI:SOURce:CLOCk <source>
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :SBUS<n>:SPI:SOURce:CLOCk command sets the source for the SPI serial 
clock.
Query Syntax :SBUS<n>:SPI:SOURce:CLOCk?
The :SBUS<n>:SPI:SOURce:CLOCk? query returns the current source for the SPI 
serial clock.
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:CLOCk:SLOPe" on page 502
??":SBUS<n>:SPI:CLOCk:TIMeout" on page 503
??":SBUS<n>:SPI:SOURce:FRAMe" on page 506
??":SBUS<n>:SPI:SOURce:MOSI" on page 508
??":SBUS<n>:SPI:SOURce:MISO" on page 507


<a id="sbus-n-spi-source-frame"></a>
### `:SBUS<n>:SPI:SOURce:FRAMe`

Guide page: 506.

#### Guide page 506

506 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:SPI:SOURce:FRAMe
 (see page 786)
Command Syntax :SBUS<n>:SPI:SOURce:FRAMe <source>
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :SBUS<n>:SPI:SOURce:FRAMe command sets the frame source when 
:SBUS<n>:SPI:FRAMing is set to CHIPselect or NOTChipselect.
Query Syntax :SBUS<n>:SPI:SOURce:FRAMe?
The :SBUS<n>:SPI:SOURce:FRAMe? query returns the current frame source for the 
SPI serial frame.
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:SOURce:CLOCk" on page 505
??":SBUS<n>:SPI:SOURce:MOSI" on page 508
??":SBUS<n>:SPI:SOURce:MISO" on page 507
??":SBUS<n>:SPI:FRAMing" on page 504


<a id="sbus-n-spi-source-miso"></a>
### `:SBUS<n>:SPI:SOURce:MISO`

Guide page: 507.

#### Guide page 507

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 507
 
:SBUS<n>:SPI:SOURce:MISO
 (see page 786)
Command Syntax :SBUS<n>:SPI:SOURce:MISO <source>
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :SBUS<n>:SPI:SOURce:MISO command sets the source for the SPI serial 
MISO data.
Query Syntax :SBUS<n>:SPI:SOURce:MISO?
The :SBUS<n>:SPI:SOURce:MISO? query returns the current source for the SPI 
serial MISO data.
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:SOURce:MOSI" on page 508
??":SBUS<n>:SPI:SOURce:CLOCk" on page 505
??":SBUS<n>:SPI:SOURce:FRAMe" on page 506
??":SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA" on page 509
??":SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA" on page 511
??":SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh" on page 510
??":SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh" on page 512


<a id="sbus-n-spi-source-mosi"></a>
### `:SBUS<n>:SPI:SOURce:MOSI`

Guide page: 508.

#### Guide page 508

508 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:SPI:SOURce:MOSI
 (see page 786)
Command Syntax :SBUS<n>:SPI:SOURce:MOSI <source>
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :SBUS<n>:SPI:SOURce:MOSI command sets the source for the SPI serial 
MOSI data.
You can also use the equivalent :SBUS<n>:SPI:SOURce:DATA command to set the 
MOSI data source.
Query Syntax :SBUS<n>:SPI:SOURce:MOSI?
The :SBUS<n>:SPI:SOURce:MOSI? query returns the current source for the SPI 
serial MOSI data.
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:SOURce:MISO" on page 507
??":SBUS<n>:SPI:SOURce:CLOCk" on page 505
??":SBUS<n>:SPI:SOURce:FRAMe" on page 506
??":SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA" on page 509
??":SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA" on page 511
??":SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh" on page 510
??":SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh" on page 512


<a id="sbus-n-spi-trigger-pattern-miso-data"></a>
### `:SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA`

Guide page: 509.

#### Guide page 509

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 509
 
:SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA
 (see page 786)
Command Syntax :SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA <string>
<string> ::= "nn...n" where n ::= {0 |1|X|$}
<string ::= "0xnn...n" where n ::= {0,..,9 | A,..,F | X | $}
The :SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA command defines the SPI data 
pattern resource according to the string parameter. This pattern, along with the 
data width, control the data pattern searched for in the data stream.
If the string parameter starts with "0x", it is a hexadecimal string made up of 
hexadecimal and X (don't care) characters; otherwise, it is a binary string made up 
of 0, 1, and X (don't care) characters.
Query Syntax :SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA?
The :SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA? query returns the current 
settings of the specified SPI data pattern resource in the binary string format.
Return Format <string><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh" on page 510
??":SBUS<n>:SPI:SOURce:MISO" on page 507
NOTE The :SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh should be set before :SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA.


<a id="sbus-n-spi-trigger-pattern-miso-width"></a>
### `:SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh`

Guide page: 510.

#### Guide page 510

510 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh
 (see page 786)
Command Syntax :SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh <width>
<width> ::= integer from 4 to 64 in NR1 format
The :SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh command sets the width of the 
SPI data pattern anywhere from 4 bits to 64 bits.
Query Syntax :SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh?
The :SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh? query returns the current SPI 
data pattern width setting.
Return Format <width><NL>
<width> ::= integer from 4 to 64 in NR1 format
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA" on page 509
??":SBUS<n>:SPI:SOURce:MISO" on page 507
NOTE The :SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh should be set before :SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA.


<a id="sbus-n-spi-trigger-pattern-mosi-data"></a>
### `:SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA`

Guide page: 511.

#### Guide page 511

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 511
 
:SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA
 (see page 786)
Command Syntax :SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA <string>
<string> ::= "nn...n" where n ::= {0 |1|X|$}
<string ::= "0xnn...n" where n ::= {0,..,9 | A,..,F | X | $}
The :SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA command defines the SPI data 
pattern resource according to the string parameter. This pattern, along with the 
data width, control the data pattern searched for in the data stream.
If the string parameter starts with "0x", it is a hexadecimal string made up of 
hexadecimal and X (don't care) characters; otherwise, it is a binary string made up 
of 0, 1, and X (don't care) characters.
Query Syntax :SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA?
The :SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA? query returns the current 
settings of the specified SPI data pattern resource in the binary string format.
Return Format <string><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh" on page 512
??":SBUS<n>:SPI:SOURce:MOSI" on page 508
NOTE The :SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh should be set before :SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA.


<a id="sbus-n-spi-trigger-pattern-mosi-width"></a>
### `:SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh`

Guide page: 512.

#### Guide page 512

512 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh
 (see page 786)
Command Syntax :SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh <width>
<width> ::= integer from 4 to 64 in NR1 format
The :SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh command sets the width of the 
SPI data pattern anywhere from 4 bits to 64 bits.
Query Syntax :SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh?
The :SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh? query returns the current SPI 
data pattern width setting.
Return Format <width><NL>
<width> ::= integer from 4 to 64 in NR1 format
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA" on page 511
??":SBUS<n>:SPI:SOURce:MOSI" on page 508
NOTE The :SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh should be set before :SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA.


<a id="sbus-n-spi-trigger-type"></a>
### `:SBUS<n>:SPI:TRIGger:TYPE`

Guide page: 513.

#### Guide page 513

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 513
 
:SBUS<n>:SPI:TRIGger:TYPE
 (see page 786)
Command Syntax :SBUS<n>:SPI:TRIGger:TYPE <value>
<value> ::= {MOSI | MISO}
The :SBUS<n>:SPI:TRIGger:TYPE command specifies whether the SPI trigger will 
be on the MOSI data or the MISO data.
When triggering on MOSI data, the data value is specified by the 
:SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA and 
:SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh commands.
When triggering on MISO data, the data value is specified by the 
:SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA and 
:SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh commands.
Query Syntax :SBUS<n>:SPI:TRIGger:TYPE?
The :SBUS<n>:SPI:TRIGger:TYPE? query returns the current SPI trigger type 
setting.
Return Format <value><NL>
<value> ::= {MOSI | MISO}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":SBUS<n>:SPI:SOURce:MOSI" on page 508
??":SBUS<n>:SPI:SOURce:MISO" on page 507
??":SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA" on page 509
??":SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA" on page 511
??":SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh" on page 510
??":SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh" on page 512
??":TRIGger:MODE" on page 582


<a id="sbus-n-spi-width"></a>
### `:SBUS<n>:SPI:WIDTh`

Guide page: 514.

#### Guide page 514

514 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:SPI:WIDTh
 (see page 786)
Command Syntax :SBUS<n>:SPI:WIDTh <word_width>
<word_width> ::= integer 4-16 in NR1 format
The :SBUS<n>:SPI:WIDTh command determines the number of bits in a word of 
data for SPI.
Query Syntax :SBUS<n>:SPI:WIDTh?
The :SBUS<n>:SPI:WIDTh? query returns the current SPI decode word width.
Return Format <word_width><NL>
<word_width> ::= integer 4-16 in NR1 format
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:SPI Commands" on page 499


<a id="sbus-n-uart-commands"></a>
### `:SBUS<n>:UART Commands`

Guide page: 515.

#### Guide page 515

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 515
 
:SBUS<n>:UART Commands
NOTE These commands are valid when the UART/RS-232 triggering and serial decode license (EMBD) is enabled.
Table 74 :SBUS<n>:UART Commands Summary
Command Query Options and Query Returns
:SBUS<n>:UART:BASE 
<base> (see page 517)
:SBUS<n>:UART:BASE? 
(see page 517)
<base> ::= {ASCii | BINary | HEX}
:SBUS<n>:UART:BAUDrat
e <baudrate> (see 
page 518)
:SBUS<n>:UART:BAUDrat
e? (see page 518)
<baudrate> ::= integer from 100 
to 8000000
:SBUS<n>:UART:BITorde
r <bitorder> (see 
page 519)
:SBUS<n>:UART:BITorde
r? (see page 519)
<bitorder> ::= {LSBFirst | 
MSBFirst}
n/a :SBUS<n>:UART:COUNt:E
RRor? (see page 520)
<frame_count> ::= integer in NR1 
format
:SBUS<n>:UART:COUNt:R
ESet (see page 521)
n/a n/a
n/a :SBUS<n>:UART:COUNt:R
XFRames? (see 
page 522)
<frame_count> ::= integer in NR1 
format
n/a :SBUS<n>:UART:COUNt:T
XFRames? (see 
page 523)
<frame_count> ::= integer in NR1 
format
:SBUS<n>:UART:FRAMing 
<value> (see page 524)
:SBUS<n>:UART:FRAMing
? (see page 524)
<value> ::= {OFF | <decimal> | 
<nondecimal>}
<decimal> ::= 8-bit integer from 
0-255 (0x00-0xff)
<nondecimal> ::= #Hnn where n ::= 
{0,..,9 | A,..,F} for hexadecimal
<nondecimal> ::= #Bnn...n where n 
::= {0 | 1} for binary
:SBUS<n>:UART:PARity 
<parity> (see 
page 525)
:SBUS<n>:UART:PARity? 
(see page 525)
<parity> ::= {EVEN | ODD | NONE}
:SBUS<n>:UART:POLarit
y <polarity> (see 
page 526)
:SBUS<n>:UART:POLarit
y? (see page 526)
<polarity> ::= {HIGH | LOW}

#### Guide page 516

516 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:UART:SOURce:
RX <source> (see 
page 527)
:SBUS<n>:UART:SOURce:
RX? (see page 527)
<source> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:SBUS<n>:UART:SOURce:
TX <source> (see 
page 528)
:SBUS<n>:UART:SOURce:
TX? (see page 528)
<source> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:SBUS<n>:UART:TRIGger
:BASE <base> (see 
page 529)
:SBUS<n>:UART:TRIGger
:BASE? (see page 529)
<base> ::= {ASCii | HEX}
:SBUS<n>:UART:TRIGger
:BURSt <value> (see 
page 530)
:SBUS<n>:UART:TRIGger
:BURSt? (see page 530)
<value> ::= {OFF | 1 to 4096 in 
NR1 format}
:SBUS<n>:UART:TRIGger
:DATA <value> (see 
page 531)
:SBUS<n>:UART:TRIGger
:DATA? (see page 531)
<value> ::= 8-bit integer from 
0-255 (0x00-0xff) in decimal, 
<hexadecimal>, <binary>, or 
<quoted_string> format
<hexadecimal> ::= #Hnn where n 
::= {0,..,9 | A,..,F} for 
hexadecimal
<binary> ::= #Bnn...n where n ::= 
{0 | 1} for binary
<quoted_string> ::= any of the 
128 valid 7-bit ASCII characters 
(or standard abbreviations)
:SBUS<n>:UART:TRIGger
:IDLE <time_value> 
(see page 532)
:SBUS<n>:UART:TRIGger
:IDLE? (see page 532)
<time_value> ::= time from 1 us 
to 10 s in NR3 format
:SBUS<n>:UART:TRIGger
:QUALifier <value> 
(see page 533)
:SBUS<n>:UART:TRIGger
:QUALifier? (see 
page 533)
<value> ::= {EQUal | NOTequal | 
GREaterthan | LESSthan}
:SBUS<n>:UART:TRIGger
:TYPE <value> (see 
page 534)
:SBUS<n>:UART:TRIGger
:TYPE? (see page 534)
<value> ::= {RSTArt | RSTOp | 
RDATa | RD1 | RD0 | RDX | 
PARityerror | TSTArt | TSTOp | 
TDATa | TD1 | TD0 | TDX}
:SBUS<n>:UART:WIDTh 
<width> (see page 535)
:SBUS<n>:UART:WIDTh? 
(see page 535)
<width> ::= {5 | 6 | 7 | 8 | 9}
Table 74 :SBUS<n>:UART Commands Summary (continued)
Command Query Options and Query Returns


<a id="sbus-n-uart-base"></a>
### `:SBUS<n>:UART:BASE`

Guide page: 517.

#### Guide page 517

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 517
 
:SBUS<n>:UART:BASE
 (see page 786)
Command Syntax :SBUS<n>:UART:BASE <base>
<base> ::= {ASCii | BINary | HEX}
The :SBUS<n>:UART:BASE command determines the base to use for the UART 
decode and Lister display.
Query Syntax :SBUS<n>:UART:BASE?
The :SBUS<n>:UART:BASE? query returns the current UART decode and Lister 
base setting.
Return Format <base><NL>
<base> ::= {ASCii | BINary | HEX}
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:UART Commands" on page 515


<a id="sbus-n-uart-baudrate"></a>
### `:SBUS<n>:UART:BAUDrate`

Guide page: 518.

#### Guide page 518

518 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:UART:BAUDrate
 (see page 786)
Command Syntax :SBUS<n>:UART:BAUDrate <baudrate>
<baudrate> ::= integer from 100 to 8000000
The :SBUS<n>:UART:BAUDrate command selects the bit rate (in bps) for the serial 
decoder and/or trigger when in UART mode. The baud rate can be set from 
100 b/s to 8 Mb/s.
If the baud rate you select does not match the system baud rate, false triggers 
may occur.
Query Syntax :SBUS<n>:UART:BAUDrate?
The :SBUS<n>:UART:BAUDrate? query returns the current UART baud rate setting.
Return Format <baudrate><NL>
<baudrate> ::= integer from 100 to 8000000
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:TYPE" on page 534


<a id="sbus-n-uart-bitorder"></a>
### `:SBUS<n>:UART:BITorder`

Guide page: 519.

#### Guide page 519

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 519
 
:SBUS<n>:UART:BITorder
 (see page 786)
Command Syntax :SBUS<n>:UART:BITorder <bitorder>
<bitorder> ::= {LSBFirst | MSBFirst}
The :SBUS<n>:UART:BITorder command specifies the order of transmission used 
by the physical Tx and Rx input signals for the serial decoder and/or trigger when 
in UART mode. LSBFirst sets the least significant bit of each message "byte" as 
transmitted first. MSBFirst sets the most significant bit as transmitted first.
Query Syntax :SBUS<n>:UART:BITorder?
The :SBUS<n>:UART:BITorder? query returns the current UART bit order setting.
Return Format <bitorder><NL>
<bitorder> ::= {LSBF | MSBF}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:TYPE" on page 534
??":SBUS<n>:UART:SOURce:RX" on page 527
??":SBUS<n>:UART:SOURce:TX" on page 528


<a id="sbus-n-uart-count-error"></a>
### `:SBUS<n>:UART:COUNt:ERRor`

Guide page: 520.

#### Guide page 520

520 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:UART:COUNt:ERRor
 (see page 786)
Query Syntax :SBUS<n>:UART:COUNt:ERRor?
Returns the UART error frame count.
Return Format <frame_count><NL>
<frame_count> ::= integer in NR1 format
Errors ??"-241, Hardware missing" on page 747
See Also ??":SBUS<n>:UART:COUNt:RESet" on page 521
??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:UART Commands" on page 515


<a id="sbus-n-uart-count-reset"></a>
### `:SBUS<n>:UART:COUNt:RESet`

Guide page: 521.

#### Guide page 521

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 521
 
:SBUS<n>:UART:COUNt:RESet
 (see page 786)
Command Syntax :SBUS<n>:UART:COUNt:RESet
Resets the UART frame counters.
Errors ??"-241, Hardware missing" on page 747
See Also ??":SBUS<n>:UART:COUNt:ERRor" on page 520
??":SBUS<n>:UART:COUNt:RXFRames" on page 522
??":SBUS<n>:UART:COUNt:TXFRames" on page 523
??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:UART Commands" on page 515


<a id="sbus-n-uart-count-rxframes"></a>
### `:SBUS<n>:UART:COUNt:RXFRames`

Guide page: 522.

#### Guide page 522

522 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:UART:COUNt:RXFRames
 (see page 786)
Query Syntax :SBUS<n>:UART:COUNt:RXFRames?
Returns the UART Rx frame count.
Return Format <frame_count><NL>
<frame_count> ::= integer in NR1 format
Errors ??"-241, Hardware missing" on page 747
See Also ??":SBUS<n>:UART:COUNt:RESet" on page 521
??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:UART Commands" on page 515


<a id="sbus-n-uart-count-txframes"></a>
### `:SBUS<n>:UART:COUNt:TXFRames`

Guide page: 523.

#### Guide page 523

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 523
 
:SBUS<n>:UART:COUNt:TXFRames
 (see page 786)
Query Syntax :SBUS<n>:UART:COUNt:TXFRames?
Returns the UART Tx frame count.
Return Format <frame_count><NL>
<frame_count> ::= integer in NR1 format
Errors ??"-241, Hardware missing" on page 747
See Also ??":SBUS<n>:UART:COUNt:RESet" on page 521
??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:MODE" on page 457
??":SBUS<n>:UART Commands" on page 515


<a id="sbus-n-uart-framing"></a>
### `:SBUS<n>:UART:FRAMing`

Guide page: 524.

#### Guide page 524

524 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:UART:FRAMing
 (see page 786)
Command Syntax :SBUS<n>:UART:FRAMing <value>
<value> ::= {OFF | <decimal> | <nondecimal>}
<decimal> ::= 8-bit integer in decimal from 0-255 (0x00-0xff)
<nondecimal> ::= #Hnn where n ::= {0,..,9 | A,..,F} for hexadecimal
<nondecimal> ::= #Bnn...n where n ::= {0 | 1} for binary
The :SBUS<n>:UART:FRAMing command determines the byte value to use for 
framing (end of packet) or to turn off framing for UART decode.
Query Syntax :SBUS<n>:UART:FRAMing?
The :SBUS<n>:UART:FRAMing? query returns the current UART decode base 
setting.
Return Format <value><NL>
<value> ::= {OFF | <decimal>}
<decimal> ::= 8-bit integer in decimal from 0-255
Errors ??"-241, Hardware missing" on page 747
See Also ??"Introduction to :SBUS<n> Commands" on page 453
??":SBUS<n>:UART Commands" on page 515


<a id="sbus-n-uart-parity"></a>
### `:SBUS<n>:UART:PARity`

Guide page: 525.

#### Guide page 525

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 525
 
:SBUS<n>:UART:PARity
 (see page 786)
Command Syntax :SBUS<n>:UART:PARity <parity>
<parity> ::= {EVEN | ODD | NONE}
The :SBUS<n>:UART:PARity command selects the parity to be used with each 
message "byte" for the serial decoder and/or trigger when in UART mode.
Query Syntax :SBUS<n>:UART:PARity?
The :SBUS<n>:UART:PARity? query returns the current UART parity setting.
Return Format <parity><NL>
<parity> ::= {EVEN | ODD | NONE}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:TYPE" on page 534


<a id="sbus-n-uart-polarity"></a>
### `:SBUS<n>:UART:POLarity`

Guide page: 526.

#### Guide page 526

526 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:UART:POLarity
 (see page 786)
Command Syntax :SBUS<n>:UART:POLarity <polarity>
<polarity> ::= {HIGH | LOW}
The :SBUS<n>:UART:POLarity command selects the polarity as idle low or idle 
high for the serial decoder and/or trigger when in UART mode.
Query Syntax :SBUS<n>:UART:POLarity?
The :SBUS<n>:UART:POLarity? query returns the current UART polarity setting.
Return Format <polarity><NL>
<polarity> ::= {HIGH | LOW}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:TYPE" on page 534


<a id="sbus-n-uart-source-rx"></a>
### `:SBUS<n>:UART:SOURce:RX`

Guide page: 527.

#### Guide page 527

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 527
 
:SBUS<n>:UART:SOURce:RX
 (see page 786)
Command Syntax :SBUS<n>:UART:SOURce:RX <source>
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :SBUS<n>:UART:SOURce:RX command controls which signal is used as the 
Rx source by the serial decoder and/or trigger when in UART mode.
Query Syntax :SBUS<n>:UART:SOURce:RX?
The :SBUS<n>:UART:SOURce:RX? query returns the current source for the UART 
Rx signal.
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:TYPE" on page 534
??":SBUS<n>:UART:BITorder" on page 519


<a id="sbus-n-uart-source-tx"></a>
### `:SBUS<n>:UART:SOURce:TX`

Guide page: 528.

#### Guide page 528

528 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:UART:SOURce:TX
 (see page 786)
Command Syntax :SBUS<n>:UART:SOURce:TX <source>
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :SBUS<n>:UART:SOURce:TX command controls which signal is used as the Tx 
source by the serial decoder and/or trigger when in UART mode.
Query Syntax :SBUS<n>:UART:SOURce:TX?
The :SBUS<n>:UART:SOURce:TX? query returns the current source for the UART 
Tx signal.
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:TYPE" on page 534
??":SBUS<n>:UART:BITorder" on page 519


<a id="sbus-n-uart-trigger-base"></a>
### `:SBUS<n>:UART:TRIGger:BASE`

Guide page: 529.

#### Guide page 529

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 529
 
:SBUS<n>:UART:TRIGger:BASE
 (see page 786)
Command Syntax :SBUS<n>:UART:TRIGger:BASE <base>
<base> ::= {ASCii | HEX}
The :SBUS<n>:UART:TRIGger:BASE command sets the front panel UART/RS232 
trigger setup data selection option:
??ASCii ??front panel data selection is from ASCII values.
??HEX ??front panel data selection is from hexadecimal values.
The :SBUS<n>:UART:TRIGger:BASE setting does not affect the 
:SBUS<n>:UART:TRIGger:DATA command which can always set data values using 
ASCII or hexadecimal values.
Query Syntax :SBUS<n>:UART:TRIGger:BASE?
The :SBUS<n>:UART:TRIGger:BASE? query returns the current UART base setting.
Return Format <base><NL>
<base> ::= {ASC | HEX}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:DATA" on page 531
NOTE The :SBUS<n>:UART:TRIGger:BASE command is independent of the :SBUS<n>:UART:BASE command which affects decode and Lister only.


<a id="sbus-n-uart-trigger-burst"></a>
### `:SBUS<n>:UART:TRIGger:BURSt`

Guide page: 530.

#### Guide page 530

530 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:UART:TRIGger:BURSt
 (see page 786)
Command Syntax :SBUS<n>:UART:TRIGger:BURSt <value>
<value> ::= {OFF | 1 to 4096 in NR1 format}
The :SBUS<n>:UART:TRIGger:BURSt command selects the burst value (Nth frame 
after idle period) in the range 1 to 4096 or OFF, for the trigger when in UART 
mode.
Query Syntax :SBUS<n>:UART:TRIGger:BURSt?
The :SBUS<n>:UART:TRIGger:BURSt? query returns the current UART trigger 
burst value.
Return Format <value><NL>
<value> ::= {OFF | 1 to 4096 in NR1 format}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:IDLE" on page 532
??":SBUS<n>:UART:TRIGger:TYPE" on page 534


<a id="sbus-n-uart-trigger-data"></a>
### `:SBUS<n>:UART:TRIGger:DATA`

Guide page: 531.

#### Guide page 531

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 531
 
:SBUS<n>:UART:TRIGger:DATA
 (see page 786)
Command Syntax :SBUS<n>:UART:TRIGger:DATA <value>
<value> ::= 8-bit integer from 0-255 (0x00-0xff) in decimal,
<hexadecimal>, <binary>, or <quoted_string> format
<hexadecimal> ::= #Hnn where n ::= {0,..,9 | A,..,F} for hexadecimal
<binary> ::= #Bnn...n where n ::= {0 | 1} for binary
<quoted_string> ::= any of the 128 valid 7-bit ASCII characters
(or standard abbreviations)
The :SBUS<n>:UART:TRIGger:DATA command selects the data byte value (0x00 to 
0xFF) for the trigger QUALifier when in UART mode. The data value is used when 
one of the RD or TD trigger types is selected.
When entering an ASCII character via the quoted string, it must be one of the 128 
valid characters (case-sensitive): "NUL", "SOH", "STX", "ETX", "EOT", "ENQ", 
"ACK", "BEL", "BS", "HT", "LF", "VT", "FF", "CR", "SO","SI", "DLE", "DC1", "DC2", 
"DC3", "DC4", "NAK", "SYN", "ETB", "CAN", "EM", "SUB", "ESC", "FS","GS", "RS", 
"US", "SP", "!", "\"", "#", "$", "%","&", "\'", "(", ")", "*", "+", ",", "-", ".", "/","0", "1", "2", 
"3", "4", "5", "6", "7", "8", "9",":", ";", "<", "=", ">", "?", "@", "A", "B", "C","D", "E", "F", 
"G", "H", "I", "J", "K", "L", "M","N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", 
"Z","[", "\\", "]", "^", "_", "`", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", 
"o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "{", "|", "}", "~", or "DEL".
Query Syntax :SBUS<n>:UART:TRIGger:DATA?
The :SBUS<n>:UART:TRIGger:DATA? query returns the current UART trigger data 
value.
Return Format <value><NL>
<value> ::= 8-bit integer in decimal from 0-255
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:BASE" on page 529
??":SBUS<n>:UART:TRIGger:TYPE" on page 534


<a id="sbus-n-uart-trigger-idle"></a>
### `:SBUS<n>:UART:TRIGger:IDLE`

Guide page: 532.

#### Guide page 532

532 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:UART:TRIGger:IDLE
 (see page 786)
Command Syntax :SBUS<n>:UART:TRIGger:IDLE <time_value>
<time_value> ::= time from 1 us to 10 s in NR3 format
The :SBUS<n>:UART:TRIGger:IDLE command selects the value of the idle period 
for burst trigger in the range from 1 us to 10 s when in UART mode.
Query Syntax :SBUS<n>:UART:TRIGger:IDLE?
The :SBUS<n>:UART:TRIGger:IDLE? query returns the current UART trigger idle 
period time.
Return Format <time_value><NL>
<time_value> ::= time from 1 us to 10 s in NR3 format
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:BURSt" on page 530
??":SBUS<n>:UART:TRIGger:TYPE" on page 534


<a id="sbus-n-uart-trigger-qualifier"></a>
### `:SBUS<n>:UART:TRIGger:QUALifier`

Guide page: 533.

#### Guide page 533

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 533
 
:SBUS<n>:UART:TRIGger:QUALifier
 (see page 786)
Command Syntax :SBUS<n>:UART:TRIGger:QUALifier <value>
<value> ::= {EQUal | NOTequal | GREaterthan | LESSthan}
The :SBUS<n>:UART:TRIGger:QUALifier command selects the data qualifier when 
:TYPE is set to RDATa, RD1, RD0, RDX, TDATa, TD1, TD0, or TDX for the trigger 
when in UART mode.
Query Syntax :SBUS<n>:UART:TRIGger:QUALifier?
The :SBUS<n>:UART:TRIGger:QUALifier? query returns the current UART trigger 
qualifier.
Return Format <value><NL>
<value> ::= {EQU | NOT | GRE | LESS}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:TYPE" on page 534


<a id="sbus-n-uart-trigger-type"></a>
### `:SBUS<n>:UART:TRIGger:TYPE`

Guide page: 534.

#### Guide page 534

534 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands
 
:SBUS<n>:UART:TRIGger:TYPE
 (see page 786)
Command Syntax :SBUS<n>:UART:TRIGger:TYPE <value>
<value> ::= {RSTArt | RSTOp | RDATa | RD1 | RD0 | RDX | PARityerror
| TSTArt | TSTOp | TDATa | TD1 | TD0 | TDX}
The :SBUS<n>:UART:TRIGger:TYPE command selects the UART trigger type.
When one of the RD or TD types is selected, the :SBUS<n>:UART:TRIGger:DATA 
and :SBUS<n>:UART:TRIGger:QUALifier commands are used to specify the data 
value and comparison operator.
The RD1, RD0, RDX, TD1, TD0, and TDX types (for triggering on data and alert bit 
values) are only valid when a 9-bit width has been selected.
Query Syntax :SBUS<n>:UART:TRIGger:TYPE?
The :SBUS<n>:UART:TRIGger:TYPE? query returns the current UART trigger data 
value.
Return Format <value><NL>
<value> ::= {RSTA | RSTO | RDAT | RD1 | RD0 | RDX | PAR | TSTA |
TSTO | TDAT | TD1 | TD0 | TDX}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:DATA" on page 531
??":SBUS<n>:UART:TRIGger:QUALifier" on page 533
??":SBUS<n>:UART:WIDTh" on page 535


<a id="sbus-n-uart-width"></a>
### `:SBUS<n>:UART:WIDTh`

Guide page: 535.

#### Guide page 535

:SBUS<n> Commands 24
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 535
 
:SBUS<n>:UART:WIDTh
 (see page 786)
Command Syntax :SBUS<n>:UART:WIDTh <width>
<width> ::= {5|6|7|8|9}
The :SBUS<n>:UART:WIDTh command determines the number of bits (5-9) for 
each message "byte" for the serial decoder and/or trigger when in UART mode.
Query Syntax :SBUS<n>:UART:WIDTh?
The :SBUS<n>:UART:WIDTh? query returns the current UART width setting.
Return Format <width><NL>
<width> ::= {5|6|7|8|9}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":SBUS<n>:UART:TRIGger:TYPE" on page 534

#### Guide page 536

536 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
24 :SBUS<n> Commands

#### Guide page 537

537
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
25 :SYSTem Commands
Control basic system functions of the oscilloscope. See "Introduction to :SYSTem 
Commands" on page 538.
Table 75 :SYSTem Commands Summary
Command Query Options and Query Returns
:SYSTem:DATE <date> 
(see page 539)
:SYSTem:DATE? (see 
page 539)
<date> ::= <year>,<month>,<day>
<year> ::= 4-digit year in NR1 
format
<month> ::= {1,..,12 | JANuary | 
FEBruary | MARch | APRil | MAY | 
JUNe | JULy | AUGust | SEPtember 
| OCTober | NOVember | DECember}
<day> ::= {1,..31}
:SYSTem:DSP <string> 
(see page 540)
n/a <string> ::= up to 75 characters 
as a quoted ASCII string
n/a :SYSTem:ERRor? (see 
page 541)
<error> ::= an integer error code
<error string> ::= quoted ASCII 
string.
See Error Messages (see page 745).
:SYSTem:LOCK <value> 
(see page 542)
:SYSTem:LOCK? (see 
page 542)
<value> ::= {{1 | ON} | {0 | 
OFF}}
:SYSTem:MENU <menu> 
(see page 543)
n/a <menu> ::= {MASK | MEASure | 
SEGMented}
:SYSTem:PERSona[:MANu
facturer] 
<manufacturer_string> 
(see page 544)
:SYSTem:PERSona[:MANu
facturer]? (see 
page 544)
<manufacturer_string> ::= quoted 
ASCII string, up to 63 characters
:SYSTem:PERSona[:MANu
facturer]:DEFault 
(see page 545)
n/a Sets manufacturer string to 
"KEYSIGHT TECHNOLOGIES"
:SYSTem:PRESet (see 
page 546)
n/a See :SYSTem:PRESet (see page 546)

#### Guide page 538

538 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
Introduction to
:SYSTem
Commands
SYSTem subsystem commands enable writing messages to the display, setting 
and reading both the time and the date, querying for errors, and saving and 
recalling setups.
:SYSTem:PROTection:LO
CK <value> (see 
page 549)
:SYSTem:PROTection:LO
CK? (see page 549)
<value> ::= {{1 | ON} | {0 | 
OFF}}
:SYSTem:RLOGger 
<setting>[,<file_name
>[,<write_mode>]] 
(see page 550)
n/a <setting> ::= {{0 | OFF} | {1 | 
ON}}
<file_name> ::= quoted ASCII 
string
<write_mode> ::= {CREate | 
APPend}
:SYSTem:RLOGger:DESTi
nation <dest> (see 
page 551)
:SYSTem:RLOGger:DESTi
nation? (see page 551)
<dest> ::= {FILE | SCReen | BOTH}
:SYSTem:RLOGger:DISPl
ay {{0 | OFF} | {1 | 
ON}} (see page 552)
:SYSTem:RLOGger:DISPl
ay? (see page 552)
<setting> ::= {0 | 1}
:SYSTem:RLOGger:FNAMe 
<file_name> (see 
page 553)
:SYSTem:RLOGger:FNAMe
? (see page 553)
<file_name> ::= quoted ASCII 
string
:SYSTem:RLOGger:STATe 
{{0 | OFF} | {1 | 
ON}} (see page 554)
:SYSTem:RLOGger:STATe
? (see page 554)
<setting> ::= {0 | 1}
:SYSTem:RLOGger:TRANs
parent {{0 | OFF} | 
{1 | ON}} (see 
page 555)
:SYSTem:RLOGger:TRANs
parent? (see page 555)
<setting> ::= {0 | 1}
:SYSTem:RLOGger:WMODe 
<write_mode> (see 
page 556)
:SYSTem:RLOGger:WMODe
? (see page 556)
<write_mode> ::= {CREate | 
APPend}
:SYSTem:SETup 
<setup_data> (see 
page 557)
:SYSTem:SETup? (see 
page 557)
<setup_data> ::= data in IEEE 
488.2 # format.
:SYSTem:TIME <time> 
(see page 559)
:SYSTem:TIME? (see 
page 559)
<time> ::= hours,minutes,seconds 
in NR1 format
Table 75 :SYSTem Commands Summary (continued)
Command Query Options and Query Returns


<a id="system-date"></a>
### `:SYSTem:DATE`

Guide page: 539.

#### Guide page 539

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 539
 
:SYSTem:DATE
 (see page 786)
Command Syntax :SYSTem:DATE <date>
<date> ::= <year>,<month>,<day>
<year> ::= 4-digit year in NR1 format
<month> ::= {1,..,12 | JANuary | FEBruary | MARch | APRil | MAY | JUNe
| JULy | AUGust | SEPtember | OCTober | NOVember | DECember}
<day> ::= {1,..,31}
The :SYSTem:DATE command sets the date. Validity checking is performed to 
ensure that the date is valid.
Query Syntax :SYSTem:DATE?
The SYSTem:DATE? query returns the date.
Return Format <year>,<month>,<day><NL>
See Also ??"Introduction to :SYSTem Commands" on page 538
??":SYSTem:TIME" on page 559


<a id="system-dsp"></a>
### `:SYSTem:DSP`

Guide page: 540.

#### Guide page 540

540 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
:SYSTem:DSP
 (see page 786)
Command Syntax :SYSTem:DSP <string>
<string> ::= quoted ASCII string (up to 75 characters)
The :SYSTem:DSP command writes the quoted string (excluding quotation marks) 
to a text box in the center of the display. Use :SYStem:DSP "" to remotely remove 
the message from the display. (Two sets of quote marks without a space between 
them creates a NULL string.) Press any menu key to manually remove the message 
from the display.
See Also ??"Introduction to :SYSTem Commands" on page 538


<a id="system-error"></a>
### `:SYSTem:ERRor`

Guide page: 541.

#### Guide page 541

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 541
 
:SYSTem:ERRor
 (see page 786)
Query Syntax :SYSTem:ERRor?
The :SYSTem:ERRor? query outputs the next error number and text from the error 
queue. The instrument has an error queue that is 30 errors deep and operates on a 
first-in, first-out basis. Repeatedly sending the :SYSTem:ERRor? query returns the 
errors in the order that they occurred until the queue is empty. Any further queries 
then return zero until another error occurs.
Return Format <error number>,<error string><NL>
<error number> ::= an integer error code in NR1 format
<error string> ::= quoted ASCII string containing the error message
Error messages are listed in Chapter 32, ?rror Messages,??starting on page 745.
See Also ??"Introduction to :SYSTem Commands" on page 538
??"*ESR (Standard Event Status Register)" on page 114
??"*CLS (Clear Status)" on page 111


<a id="system-lock"></a>
### `:SYSTem:LOCK`

Guide page: 542.

#### Guide page 542

542 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
:SYSTem:LOCK
 (see page 786)
Command Syntax :SYSTem:LOCK <value>
<value> ::= {{1 | ON} | {0 | OFF}}
The :SYSTem:LOCK command disables the front panel. LOCK ON is the equivalent 
of sending a local lockout message over the programming interface.
Query Syntax :SYSTem:LOCK?
The :SYSTem:LOCK? query returns the lock status of the front panel.
Return Format <value><NL>
<value> ::= {1 | 0}
See Also ??"Introduction to :SYSTem Commands" on page 538


<a id="system-menu"></a>
### `:SYSTem:MENU`

Guide page: 543.

#### Guide page 543

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 543
 
:SYSTem:MENU
 (see page 786)
Command Syntax :SYSTem:MENU <menu>
<menu> ::= {MASK | MEASure | SEGMented}
The :SYSTem:MENU command changes the front panel softkey menu.


<a id="system-persona-manufacturer"></a>
### `:SYSTem:PERSona[:MANufacturer]`

Guide page: 544.

#### Guide page 544

544 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
:SYSTem:PERSona[:MANufacturer]
 (see page 786)
Command Syntax :SYSTem:PERSona[:MANufacturer] <manufacturer_string>
<manufacturer_string> ::= ::= quoted ASCII string, up to 63 characters
The :SYSTem:PERSona[:MANufacturer] command lets you change the 
manufacturer string portion of the identification string returned by the *IDN? 
query.
The default manufacturer string is "KEYSIGHT TECHNOLOGIES".
If your remote programs depend on a legacy manufacturer string, for example, you 
could use this command to set the manufacturer string to "AGILENT 
TECHNOLOGIES".
Query Syntax :SYSTem:PERSona[:MANufacturer]?
The :SYSTem:PERSona[:MANufacturer]? query returns the currently set 
manufacturer string.
Return Format <manufacturer_string><NL>
See Also ??"*IDN (Identification Number)" on page 116
??":SYSTem:PERSona[:MANufacturer]:DEFault" on page 545
??"Introduction to :SYSTem Commands" on page 538


<a id="system-persona-manufacturer-default"></a>
### `:SYSTem:PERSona[:MANufacturer]:DEFault`

Guide page: 545.

#### Guide page 545

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 545
 
:SYSTem:PERSona[:MANufacturer]:DEFault
 (see page 786)
Command Syntax :SYSTem:PERSona[:MANufacturer]:DEFault
The :SYSTem:PERSona[:MANufacturer]:DEFault command sets the manufacturer 
string to "KEYSIGHT TECHNOLOGIES".
See Also ??"*IDN (Identification Number)" on page 116
??":SYSTem:PERSona[:MANufacturer]" on page 544
??"Introduction to :SYSTem Commands" on page 538


<a id="system-preset"></a>
### `:SYSTem:PRESet`

Guide page: 546.

#### Guide page 546

546 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
:SYSTem:PRESet
 (see page 786)
Command Syntax :SYSTem:PRESet
The :SYSTem:PRESet command places the instrument in a known state. This is the 
same as pressing the [Default Setup] key or [Save/Recall] > Default/Erase > Default 
Setup on the front panel.
When you perform a default setup, some user settings (like preferences) remain 
unchanged. To reset all user settings to their factory defaults, use the *RST 
command.
Reset conditions are:
Acquire Menu
Mode Normal
Averaging Off
# Averages 8
Analog Channel Menu
Channel 1 On
Channel 2 Off
Volts/division 5.00 V
Offset 0.00
Coupling DC
Probe attenuation 10:1
Vernier Off
Invert Off
BW limit Off
Impedance 1 M Ohm (cannot be changed)
Units Volts
Skew 0
Cursor Menu
Source Channel 1

#### Guide page 547

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 547
 
Display Menu
Persistence Off
Grid 20%
Quick Meas Menu
Source Channel 1
Run Control
Scope is running
Time Base Menu
Main time/division 100 us
Main time base delay 0.00 s
Delay time/division 500 ns
Delay time base delay 0.00 s
Reference center
Mode main
Vernier Off
Trigger Menu
Type Edge
Mode Auto
Coupling dc
Source Channel 1
Level 0.0 V
Slope Positive
HF Reject and noise reject Off
Holdoff 60 ns
External probe attenuation 10:1
External Units Volts
External Impedance 1 M Ohm (cannot be changed)

#### Guide page 548

548 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
See Also ??"Introduction to Common (*) Commands" on page 109
??"*RST (Reset)" on page 121


<a id="system-protection-lock"></a>
### `:SYSTem:PROTection:LOCK`

Guide page: 549.

#### Guide page 549

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 549
 
:SYSTem:PROTection:LOCK
 (see page 786)
Command Syntax :SYSTem:PROTection:LOCK <value>
<value> ::= {{1 | ON} | {0 | OFF}}
The :SYSTem:PROTection:LOCK command disables the fifty ohm impedance 
setting for all analog channels.
Query Syntax :SYSTem:PROTection:LOCK?
The :SYSTem:PROTection:LOCK? query returns the analog channel protection lock 
status.
Return Format <value><NL>
<value> ::= {1 | 0}
See Also ??"Introduction to :SYSTem Commands" on page 538


<a id="system-rlogger"></a>
### `:SYSTem:RLOGger`

Guide page: 550.

#### Guide page 550

550 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
:SYSTem:RLOGger
 (see page 786)
Command Syntax :SYSTem:RLOGger <setting>[,<file_name>[,<write_mode>]]
<setting> ::= {{0 | OFF} | {1 | ON}}
<file_name> ::= quoted ASCII string
<write_mode> ::= {CREate | APPend}
The :SYSTem:RLOGger command enables or disables remote command logging, 
optionally specifying the log file name and write mode.
See Also ??":SYSTem:RLOGger:DESTination" on page 551
??":SYSTem:RLOGger:DISPlay" on page 552
??":SYSTem:RLOGger:FNAMe" on page 553
??":SYSTem:RLOGger:STATe" on page 554
??":SYSTem:RLOGger:TRANsparent" on page 555
??":SYSTem:RLOGger:WMODe" on page 556


<a id="system-rlogger-destination"></a>
### `:SYSTem:RLOGger:DESTination`

Guide page: 551.

#### Guide page 551

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 551
 
:SYSTem:RLOGger:DESTination
 (see page 786)
Command Syntax :SYSTem:RLOGger:DESTination <dest>
<dest> ::= {FILE | SCReen | BOTH}
The :SYSTem:RLOGger:DESTination command specifies whether remote 
commands are logged to a text file (on a connected USB storage device), logged 
to the screen, or both.
Query Syntax :SYSTem:RLOGger:DESTination?
The :SYSTem:RLOGger:DESTination? query returns the remote command logging 
destination.
Return Format <dest><NL>
<dest> ::= {FILE | SCR | BOTH}
See Also ??":SYSTem:RLOGger" on page 550
??":SYSTem:RLOGger:DISPlay" on page 552
??":SYSTem:RLOGger:FNAMe" on page 553
??":SYSTem:RLOGger:STATe" on page 554
??":SYSTem:RLOGger:TRANsparent" on page 555
??":SYSTem:RLOGger:WMODe" on page 556
NOTE If the destination is changed while remote command logging is running, remote command logging is turned off.


<a id="system-rlogger-display"></a>
### `:SYSTem:RLOGger:DISPlay`

Guide page: 552.

#### Guide page 552

552 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
:SYSTem:RLOGger:DISPlay
 (see page 786)
Command Syntax :SYSTem:RLOGger:DISPlay {{0 | OFF} | {1 | ON}}
The :SYSTem:RLOGger:DISPlay command enables or disables the screen display 
of logged remote commands and their return values (if applicable).
Query Syntax :SYSTem:RLOGger:DISPlay?
The :SYSTem:RLOGger:DISPlay? query returns whether the screen display for 
remote command logging is enabled or disabled.
Return Format <setting><NL>
<setting> ::= {0 | 1}
See Also ??":SYSTem:RLOGger" on page 550
??":SYSTem:RLOGger:DESTination" on page 551
??":SYSTem:RLOGger:FNAMe" on page 553
??":SYSTem:RLOGger:STATe" on page 554
??":SYSTem:RLOGger:TRANsparent" on page 555
??":SYSTem:RLOGger:WMODe" on page 556


<a id="system-rlogger-fname"></a>
### `:SYSTem:RLOGger:FNAMe`

Guide page: 553.

#### Guide page 553

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 553
 
:SYSTem:RLOGger:FNAMe
 (see page 786)
Command Syntax :SYSTem:RLOGger:FNAMe <file_name>
<file_name> ::= quoted ASCII string
The :SYSTem:RLOGger:FNAMe command specifies the remote command log file 
name.
Because log files are ASCII text files, the ".txt" extension is automatically added to 
the name specified.
Query Syntax :SYSTem:RLOGger:FNAMe?
The :SYSTem:RLOGger:FNAMe? query returns the remote command log file name.
Return Format <file_name><NL>
See Also ??":SYSTem:RLOGger" on page 550
??":SYSTem:RLOGger:DESTination" on page 551
??":SYSTem:RLOGger:DISPlay" on page 552
??":SYSTem:RLOGger:STATe" on page 554
??":SYSTem:RLOGger:TRANsparent" on page 555
??":SYSTem:RLOGger:WMODe" on page 556


<a id="system-rlogger-state"></a>
### `:SYSTem:RLOGger:STATe`

Guide page: 554.

#### Guide page 554

554 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
:SYSTem:RLOGger:STATe
 (see page 786)
Command Syntax :SYSTem:RLOGger:STATe {{0 | OFF} | {1 | ON}}
The :SYSTem:RLOGger:STATe command enables or disables remote command 
logging.
Query Syntax :SYSTem:RLOGger:STATe?
The :SYSTem:RLOGger:STATe? query returns the remote command logging state.
Return Format <setting><NL>
<setting> ::= {0 | 1}
See Also ??":SYSTem:RLOGger" on page 550
??":SYSTem:RLOGger:DESTination" on page 551
??":SYSTem:RLOGger:DISPlay" on page 552
??":SYSTem:RLOGger:FNAMe" on page 553
??":SYSTem:RLOGger:TRANsparent" on page 555
??":SYSTem:RLOGger:WMODe" on page 556


<a id="system-rlogger-transparent"></a>
### `:SYSTem:RLOGger:TRANsparent`

Guide page: 555.

#### Guide page 555

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 555
 
:SYSTem:RLOGger:TRANsparent
 (see page 786)
Command Syntax :SYSTem:RLOGger:TRANsparent {{0 | OFF} | {1 | ON}}
The :SYSTem:RLOGger:TRANsparent command specifies whether the screen 
display background for remote command logging is transparent or solid.
Query Syntax :SYSTem:RLOGger:TRANsparent?
The :SYSTem:RLOGger:TRANsparent? query returns the setting for transparent 
screen display background.
Return Format <setting><NL>
<setting> ::= {0 | 1}
See Also ??":SYSTem:RLOGger" on page 550
??":SYSTem:RLOGger:DESTination" on page 551
??":SYSTem:RLOGger:DISPlay" on page 552
??":SYSTem:RLOGger:FNAMe" on page 553
??":SYSTem:RLOGger:STATe" on page 554
??":SYSTem:RLOGger:WMODe" on page 556


<a id="system-rlogger-wmode"></a>
### `:SYSTem:RLOGger:WMODe`

Guide page: 556.

#### Guide page 556

556 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
:SYSTem:RLOGger:WMODe
 (see page 786)
Command Syntax :SYSTem:RLOGger:WMODe <write_mode>
<write_mode> ::= {CREate | APPend}
The :SYSTem:RLOGger:WMODe command specifies the remote command logging 
write mode.
Query Syntax :SYSTem:RLOGger:WMODe?
The :SYSTem:RLOGger:WMODe? query returns the remote command logging 
write mode.
Return Format <write_mode><NL>
<write_mode> ::= {CRE | APP}
See Also ??":SYSTem:RLOGger" on page 550
??":SYSTem:RLOGger:DESTination" on page 551
??":SYSTem:RLOGger:DISPlay" on page 552
??":SYSTem:RLOGger:FNAMe" on page 553
??":SYSTem:RLOGger:STATe" on page 554
??":SYSTem:RLOGger:TRANsparent" on page 555


<a id="system-setup"></a>
### `:SYSTem:SETup`

Guide page: 557.

#### Guide page 557

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 557
 
:SYSTem:SETup
 (see page 786)
Command Syntax :SYSTem:SETup <setup_data>
<setup_data> ::= binary block data in IEEE 488.2 # format.
The :SYSTem:SETup command sets the oscilloscope as defined by the data in the 
setup (learn) string sent from the controller. The setup string does not change the 
interface mode or interface address.
Query Syntax :SYSTem:SETup?
The :SYSTem:SETup? query operates the same as the *LRN? query. It outputs the 
current oscilloscope setup in the form of a learn string to the controller. The setup 
(learn) string is sent and received as a binary block of data. The format for the data 
transmission is the # format defined in the IEEE 488.2 specification.
Return Format <setup_data><NL>
<setup_data> ::= binary block data in IEEE 488.2 # format
See Also ??"Introduction to :SYSTem Commands" on page 538
??"*LRN (Learn Device Setup)" on page 117
Example Code ' SAVE_SYSTEM_SETUP - The :SYSTEM:SETUP? query returns a program
' message that contains the current state of the instrument. Its
' format is a definite-length binary block, for example,
' #800075595<setup string><NL>
' where the setup string is 75595 bytes in length.
myScope.WriteString ":SYSTEM:SETUP?"
varQueryResult = myScope.ReadIEEEBlock(BinaryType_UI1)
CheckForInstrumentErrors ' After reading query results.
' Output setup string to a file:
Dim strPath As String
strPath = "c:\scope\config\setup.dat"
' Open file for output.
Close #1 ' If #1 is open, close it.
Open strPath For Binary Access Write Lock Write As #1
Put #1, , varQueryResult ' Write data.
Close #1 ' Close file.
' RESTORE_SYSTEM_SETUP - Read the setup string from a file and
' write it back to the oscilloscope.
Dim varSetupString As Variant
strPath = "c:\scope\config\setup.dat"
' Open file for input.
Open strPath For Binary Access Read As #1
Get #1, , varSetupString ' Read data.
Close #1 ' Close file.

#### Guide page 558

558 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands
 
' Write setup string back to oscilloscope using ":SYSTEM:SETUP"
' command:
myScope.WriteIEEEBlock ":SYSTEM:SETUP ", varSetupString
CheckForInstrumentErrors
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="system-time"></a>
### `:SYSTem:TIME`

Guide page: 559.

#### Guide page 559

:SYSTem Commands 25
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 559
 
:SYSTem:TIME
 (see page 786)
Command Syntax :SYSTem:TIME <time>
<time> ::= hours,minutes,seconds in NR1 format
The :SYSTem:TIME command sets the system time, using a 24-hour format. 
Commas are used as separators. Validity checking is performed to ensure that the 
time is valid.
Query Syntax :SYSTem:TIME? <time>
The :SYSTem:TIME? query returns the current system time.
Return Format <time><NL>
<time> ::= hours,minutes,seconds in NR1 format
See Also ??"Introduction to :SYSTem Commands" on page 538
??":SYSTem:DATE" on page 539

#### Guide page 560

560 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
25 :SYSTem Commands

#### Guide page 561

561
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
26 :TIMebase Commands
Control all horizontal sweep functions. See "Introduction to :TIMebase 
Commands" on page 562.
Table 76 :TIMebase Commands Summary
Command Query Options and Query Returns
:TIMebase:MODE 
<value> (see page 563)
:TIMebase:MODE? (see 
page 563)
<value> ::= {MAIN | WINDow | XY | 
ROLL}
:TIMebase:POSition 
<pos> (see page 564)
:TIMebase:POSition? 
(see page 564)
<pos> ::= time from the trigger 
event to the display reference 
point in NR3 format
:TIMebase:RANGe 
<range_value> (see 
page 565)
:TIMebase:RANGe? (see 
page 565)
<range_value> ::= time for 10 div 
in seconds in NR3 format
:TIMebase:REFerence 
{LEFT | CENTer | 
RIGHt} (see page 566)
:TIMebase:REFerence? 
(see page 566)
<return_value> ::= {LEFT | CENTer 
| RIGHt}
:TIMebase:SCALe 
<scale_value> (see 
page 567)
:TIMebase:SCALe? (see 
page 567)
<scale_value> ::= time/div in 
seconds in NR3 format
:TIMebase:VERNier {{0 
| OFF} | {1 | ON}} 
(see page 568)
:TIMebase:VERNier? 
(see page 568)
{0 | 1}
:TIMebase:WINDow:POSi
tion <pos> (see 
page 569)
:TIMebase:WINDow:POSi
tion? (see page 569)
<pos> ::= time from the trigger 
event to the zoomed view 
reference point in NR3 format
:TIMebase:WINDow:RANG
e <range_value> (see 
page 570)
:TIMebase:WINDow:RANG
e? (see page 570)
<range value> ::= range value in 
seconds in NR3 format for the 
zoomed window
:TIMebase:WINDow:SCAL
e <scale_value> (see 
page 571)
:TIMebase:WINDow:SCAL
e? (see page 571)
<scale_value> ::= scale value in 
seconds in NR3 format for the 
zoomed window

#### Guide page 562

562 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
26 :TIMebase Commands
 
Introduction to
:TIMebase
Commands
The TIMebase subsystem commands control the horizontal (X-axis) functions and 
set the oscilloscope to X-Y mode (where channel 1 becomes the X input and 
channel 2 becomes the Y input). The time per division, delay, vernier control, and 
reference can be controlled for the main and window (zoomed) time bases.
Reporting the Setup
Use :TIMebase? to query setup information for the TIMebase subsystem.
Return Format
The following is a sample response from the :TIMebase? query. In this case, the 
query was issued following a *RST command.
:TIM:MODE MAIN;REF CENT;MAIN:RANG +1.00E-03;POS +0.0E+00


<a id="timebase-mode"></a>
### `:TIMebase:MODE`

Guide page: 563.

#### Guide page 563

:TIMebase Commands 26
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 563
 
:TIMebase:MODE
 (see page 786)
Command Syntax :TIMebase:MODE <value>
<value> ::= {MAIN | WINDow | XY | ROLL}
The :TIMebase:MODE command sets the current time base. There are four time 
base modes:
??MAIN ??The normal time base mode is the main time base. It is the default time 
base mode after the *RST (Reset) command.
??WINDow ??In the WINDow (zoomed or delayed) time base mode, 
measurements are made in the zoomed time base if possible; otherwise, the 
measurements are made in the main time base.
??XY ??In the XY mode, the :TIMebase:RANGe, :TIMebase:POSition, and 
:TIMebase:REFerence commands are not available. No measurements are 
available in this mode.
??ROLL ??In the ROLL mode, data moves continuously across the display from 
left to right. The oscilloscope runs continuously and is untriggered. The 
:TIMebase:REFerence selection changes to RIGHt.
Query Syntax :TIMebase:MODE?
The :TIMebase:MODE query returns the current time base mode.
Return Format <value><NL>
<value> ::= {MAIN | WIND | XY | ROLL}
See Also ??"Introduction to :TIMebase Commands" on page 562
??"*RST (Reset)" on page 121
??":TIMebase:RANGe" on page 565
??":TIMebase:POSition" on page 564
??":TIMebase:REFerence" on page 566
Example Code ' TIMEBASE_MODE - (not executed in this example)
' Set the time base mode to MAIN, DELAYED, XY, or ROLL.
' Set time base mode to main.
myScope.WriteString ":TIMEBASE:MODE MAIN"
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="timebase-position"></a>
### `:TIMebase:POSition`

Guide page: 564.

#### Guide page 564

564 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
26 :TIMebase Commands
 
:TIMebase:POSition
 (see page 786)
Command Syntax :TIMebase:POSition <pos>
<pos> ::= time in seconds from the trigger to the display reference
in NR3 format
The :TIMebase:POSition command sets the time interval between the trigger event 
and the display reference point on the screen. The display reference point is either 
left, right, or center and is set with the :TIMebase:REFerence command. The 
maximum position value depends on the time/division settings.
Query Syntax :TIMebase:POSition?
The :TIMebase:POSition? query returns the current time from the trigger to the 
display reference in seconds.
Return Format <pos><NL>
<pos> ::= time in seconds from the trigger to the display reference
in NR3 format
See Also ??"Introduction to :TIMebase Commands" on page 562
??":TIMebase:REFerence" on page 566
??":TIMebase:RANGe" on page 565
??":TIMebase:SCALe" on page 567
??":TIMebase:WINDow:POSition" on page 569
??":TIMebase:DELay" on page 743
NOTE This command is an alias for the :TIMebase:DELay command.


<a id="timebase-range"></a>
### `:TIMebase:RANGe`

Guide page: 565.

#### Guide page 565

:TIMebase Commands 26
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 565
 
:TIMebase:RANGe
 (see page 786)
Command Syntax :TIMebase:RANGe <range_value>
<range_value> ::= time for 10 div in seconds in NR3 format
The :TIMebase:RANGe command sets the full-scale horizontal time in seconds for 
the main window. The range is 10 times the current time-per-division setting.
Query Syntax :TIMebase:RANGe?
The :TIMebase:RANGe query returns the current full-scale range value for the 
main window.
Return Format <range_value><NL>
<range_value> ::= time for 10 div in seconds in NR3 format
See Also ??"Introduction to :TIMebase Commands" on page 562
??":TIMebase:MODE" on page 563
??":TIMebase:SCALe" on page 567
??":TIMebase:WINDow:RANGe" on page 570
Example Code ' TIME_RANGE - Sets the full scale horizontal time in seconds. The
' range value is 10 times the time per division.
myScope.WriteString ":TIM:RANG 2e-3" ' Set the time range to 0.002
seconds.
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="timebase-reference"></a>
### `:TIMebase:REFerence`

Guide page: 566.

#### Guide page 566

566 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
26 :TIMebase Commands
 
:TIMebase:REFerence
 (see page 786)
Command Syntax :TIMebase:REFerence <reference>
<reference> ::= {LEFT | CENTer | RIGHt}
The :TIMebase:REFerence command sets the time reference to one division from 
the left side of the screen, to the center of the screen, or to one division from the 
right side of the screen. Time reference is the point on the display where the 
trigger point is referenced.
Query Syntax :TIMebase:REFerence?
The :TIMebase:REFerence? query returns the current display reference for the main 
window.
Return Format <reference><NL>
<reference> ::= {LEFT | CENT | RIGH}
See Also ??"Introduction to :TIMebase Commands" on page 562
??":TIMebase:MODE" on page 563
Example Code ' TIME_REFERENCE - Possible values are LEFT, CENTer, or RIGHt.
' - LEFT sets the display reference one time division from the left.
' - CENTer sets the display reference to the center of the screen.
' - RIGHt sets the display reference one time division from the righ
t.
myScope.WriteString ":TIMebase:REFerence CENTer" ' Set reference to
center.
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="timebase-scale"></a>
### `:TIMebase:SCALe`

Guide page: 567.

#### Guide page 567

:TIMebase Commands 26
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 567
 
:TIMebase:SCALe
 (see page 786)
Command Syntax :TIMebase:SCALe <scale_value>
<scale_value> ::= time/div in seconds in NR3 format
The :TIMebase:SCALe command sets the horizontal scale or units per division for 
the main window.
Query Syntax :TIMebase:SCALe?
The :TIMebase:SCALe? query returns the current horizontal scale setting in 
seconds per division for the main window.
Return Format <scale_value><NL>
<scale_value> ::= time/div in seconds in NR3 format
See Also ??"Introduction to :TIMebase Commands" on page 562
??":TIMebase:RANGe" on page 565
??":TIMebase:WINDow:SCALe" on page 571
??":TIMebase:WINDow:RANGe" on page 570


<a id="timebase-vernier"></a>
### `:TIMebase:VERNier`

Guide page: 568.

#### Guide page 568

568 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
26 :TIMebase Commands
 
:TIMebase:VERNier
 (see page 786)
Command Syntax :TIMebase:VERNier <vernier value>
<vernier value> ::= {{1 | ON} | {0 | OFF}
The :TIMebase:VERNier command specifies whether the time base control's 
vernier (fine horizontal adjustment) setting is ON (1) or OFF (0).
Query Syntax :TIMebase:VERNier?
The :TIMebase:VERNier? query returns the current state of the time base control's 
vernier setting.
Return Format <vernier value><NL>
<vernier value> ::= {0 | 1}
See Also ??"Introduction to :TIMebase Commands" on page 562


<a id="timebase-window-position"></a>
### `:TIMebase:WINDow:POSition`

Guide page: 569.

#### Guide page 569

:TIMebase Commands 26
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 569
 
:TIMebase:WINDow:POSition
 (see page 786)
Command Syntax :TIMebase:WINDow:POSition <pos value>
<pos value> ::= time from the trigger event to the zoomed (delayed)
view reference point in NR3 format
The :TIMebase:WINDow:POSition command sets the horizontal position in the 
zoomed (delayed) view of the main sweep. The main sweep range and the main 
sweep horizontal position determine the range for this command. The value for 
this command must keep the zoomed view window within the main sweep range.
Query Syntax :TIMebase:WINDow:POSition?
The :TIMebase:WINDow:POSition? query returns the current horizontal window 
position setting in the zoomed view.
Return Format <value><NL>
<value> ::= position value in seconds
See Also ??"Introduction to :TIMebase Commands" on page 562
??":TIMebase:MODE" on page 563
??":TIMebase:POSition" on page 564
??":TIMebase:RANGe" on page 565
??":TIMebase:SCALe" on page 567
??":TIMebase:WINDow:RANGe" on page 570
??":TIMebase:WINDow:SCALe" on page 571


<a id="timebase-window-range"></a>
### `:TIMebase:WINDow:RANGe`

Guide page: 570.

#### Guide page 570

570 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
26 :TIMebase Commands
 
:TIMebase:WINDow:RANGe
 (see page 786)
Command Syntax :TIMebase:WINDow:RANGe <range value>
<range value> ::= range value in seconds in NR3 format
The :TIMebase:WINDow:RANGe command sets the full-scale horizontal time in 
seconds for the zoomed (delayed) window. The range is 10 times the current 
zoomed view window seconds per division setting. The main sweep range 
determines the range for this command. The maximum value is one half of the 
:TIMebase:RANGe value.
Query Syntax :TIMebase:WINDow:RANGe?
The :TIMebase:WINDow:RANGe? query returns the current window timebase 
range setting.
Return Format <value><NL>
<value> ::= range value in seconds
See Also ??"Introduction to :TIMebase Commands" on page 562
??":TIMebase:RANGe" on page 565
??":TIMebase:POSition" on page 564
??":TIMebase:SCALe" on page 567


<a id="timebase-window-scale"></a>
### `:TIMebase:WINDow:SCALe`

Guide page: 571.

#### Guide page 571

:TIMebase Commands 26
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 571
 
:TIMebase:WINDow:SCALe
 (see page 786)
Command Syntax :TIMebase:WINDow:SCALe <scale_value>
<scale_value> ::= scale value in seconds in NR3 format
The :TIMebase:WINDow:SCALe command sets the zoomed (delayed) window 
horizontal scale (seconds/division). The main sweep scale determines the range 
for this command. The maximum value is one half of the :TIMebase:SCALe value.
Query Syntax :TIMebase:WINDow:SCALe?
The :TIMebase:WINDow:SCALe? query returns the current zoomed window scale 
setting.
Return Format <scale_value><NL>
<scale_value> ::= current seconds per division for the zoomed window
See Also ??"Introduction to :TIMebase Commands" on page 562
??":TIMebase:RANGe" on page 565
??":TIMebase:POSition" on page 564
??":TIMebase:SCALe" on page 567
??":TIMebase:WINDow:RANGe" on page 570

#### Guide page 572

572 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
26 :TIMebase Commands

#### Guide page 573

573
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
27 :TRIGger Commands
Control the trigger modes and parameters for each trigger type. See:
??"Introduction to :TRIGger Commands" on page 573
??"General :TRIGger Commands" on page 575
??":TRIGger[:EDGE] Commands" on page 585
??":TRIGger:GLITch Commands" on page 591 (Pulse Width trigger)
??":TRIGger:PATTern Commands" on page 599 (DSOX1000-Series oscilloscopes 
only)
??":TRIGger:SHOLd Commands" on page 604 (DSOX1000-Series oscilloscopes 
only)
??":TRIGger:TRANsition Commands" on page 610 (DSOX1000-Series 
oscilloscopes only)
??":TRIGger:TV Commands" on page 615
Introduction to
:TRIGger
Commands
The commands in the TRIGger subsystem define the conditions for an internal 
trigger. Many of these commands are valid in multiple trigger modes.
The default trigger mode is :EDGE.
The trigger subsystem controls the trigger sweep mode and the trigger 
specification. The trigger sweep (see ":TRIGger:SWEep" on page 584) can be 
AUTO or NORMal.
??NORMal mode ??displays a waveform only if a trigger signal is present and the 
trigger conditions are met. Otherwise the oscilloscope does not trigger and the 
display is not updated. This mode is useful for low-repetitive-rate signals.
??AUTO trigger mode ??generates an artificial trigger event if the trigger 
specification is not satisfied within a preset time, acquires unsynchronized data 
and displays it.
AUTO mode is useful for signals other than low-repetitive-rate signals. You 
must use this mode to display a DC signal because there are no edges on which 
to trigger.
The following trigger types are available (see ":TRIGger:MODE" on page 582).
??Edge triggering??identifies a trigger by looking for a specified slope and voltage 
level on a waveform.

#### Guide page 574

574 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
??Pulse width triggering??(:TRIGger:GLITch commands) sets the oscilloscope to 
trigger on a positive pulse or on a negative pulse of a specified width.
??Pattern triggering??identifies a trigger condition by looking for a specified 
pattern. This pattern is a logical AND combination of the channels. You can also 
trigger on a specified time duration of a pattern.
??TV triggering??is used to capture the complicated waveforms of television 
equipment. The trigger circuitry detects the vertical and horizontal interval of 
the waveform and produces triggers based on the TV trigger settings you 
selected. TV triggering requires greater than 翹 division of sync amplitude with 
any analog channel as the trigger source.
Reporting the Setup
Use :TRIGger? to query setup information for the TRIGger subsystem.
Return Format
The return format for the TRIGger? query varies depending on the current mode. 
The following is a sample response from the :TRIGger? query. In this case, the 
query was issued following a *RST command.
:TRIG:MODE EDGE;SWE AUTO;NREJ 0;HFR 0;HOLD +60.0000000000000E-09;
:TRIG:EDGE:SOUR CHAN1;LEV +0.00000E+00;SLOP POS;REJ OFF;COUP DC

#### Guide page 575

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 575
 
General :TRIGger Commands
Table 77 General :TRIGger Commands Summary
Command Query Options and Query Returns
:TRIGger:FORCe (see 
page 576)
n/a n/a
:TRIGger:HFReject {{0 
| OFF} | {1 | ON}} 
(see page 577)
:TRIGger:HFReject? 
(see page 577)
{0 | 1}
:TRIGger:HOLDoff 
<holdoff_time> (see 
page 578)
:TRIGger:HOLDoff? 
(see page 578)
<holdoff_time> ::= 60 ns to 10 s 
in NR3 format
:TRIGger:LEVel:ASETup 
(see page 579)
n/a n/a
:TRIGger:LEVel:HIGH 
<level>, <source> 
(see page 580)
:TRIGger:LEVel:HIGH? 
<source> (see 
page 580)
<level> ::= .75 x full-scale 
voltage from center screen in NR3 
format.
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) 
in NR1 format
:TRIGger:LEVel:LOW 
<level>, <source> 
(see page 581)
:TRIGger:LEVel:LOW? 
<source> (see 
page 581)
<level> ::= .75 x full-scale 
voltage from center screen in NR3 
format.
<source> ::= CHANnel<n>
<n> ::= 1 to (# analog channels) 
in NR1 format
:TRIGger:MODE <mode> 
(see page 582)
:TRIGger:MODE? (see 
page 582)
<mode> ::= {EDGE | GLITch | 
PATTern | SHOLd | TRANsition | TV 
| SBUS1}
<return_value> ::= {<mode> | 
<none>}
<none> ::= query returns "NONE" 
if the :TIMebase:MODE is ROLL or 
XY
:TRIGger:NREJect {{0 
| OFF} | {1 | ON}} 
(see page 583)
:TRIGger:NREJect? 
(see page 583)
{0 | 1}
:TRIGger:SWEep 
<sweep> (see page 584)
:TRIGger:SWEep? (see 
page 584)
<sweep> ::= {AUTO | NORMal}


<a id="trigger-force"></a>
### `:TRIGger:FORCe`

Guide page: 576.

#### Guide page 576

576 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:FORCe
 (see page 786)
Command Syntax :TRIGger:FORCe
The :TRIGger:FORCe command causes an acquisition to be captured even though 
the trigger condition has not been met. This command is equivalent to the front 
panel [Force Trigger] key.
See Also ??"Introduction to :TRIGger Commands" on page 573


<a id="trigger-hfreject"></a>
### `:TRIGger:HFReject`

Guide page: 577.

#### Guide page 577

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 577
 
:TRIGger:HFReject
 (see page 786)
Command Syntax :TRIGger:HFReject <value>
<value> ::= {{0 | OFF} | {1 | ON}}
The :TRIGger:HFReject command turns the high frequency reject filter off and on. 
The high frequency reject filter adds a 50 kHz low-pass filter in the trigger path to 
remove high frequency components from the trigger waveform. Use this filter to 
remove high-frequency noise, such as AM or FM broadcast stations, from the 
trigger path.
Query Syntax :TRIGger:HFReject?
The :TRIGger:HFReject? query returns the current high frequency reject filter 
mode.
Return Format <value><NL>
<value> ::= {0 | 1}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger[:EDGE]:REJect" on page 588


<a id="trigger-holdoff"></a>
### `:TRIGger:HOLDoff`

Guide page: 578.

#### Guide page 578

578 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:HOLDoff
 (see page 786)
Command Syntax :TRIGger:HOLDoff <holdoff_time>
<holdoff_time> ::= 60 ns to 10 s in NR3 format
The :TRIGger:HOLDoff command defines the holdoff time value in seconds. 
Holdoff keeps a trigger from occurring until after a certain amount of time has 
passed since the last trigger. This feature is valuable when a waveform crosses the 
trigger level multiple times during one period of the waveform. Without holdoff, 
the oscilloscope could trigger on each of the crossings, producing a confusing 
waveform. With holdoff set correctly, the oscilloscope always triggers on the same 
crossing. The correct holdoff setting is typically slightly less than one period.
Query Syntax :TRIGger:HOLDoff?
The :TRIGger:HOLDoff? query returns the holdoff time value for the current trigger 
mode.
Return Format <holdoff_time><NL>
<holdoff_time> ::= the holdoff time value in seconds in NR3 format.
See Also ??"Introduction to :TRIGger Commands" on page 573


<a id="trigger-level-asetup"></a>
### `:TRIGger:LEVel:ASETup`

Guide page: 579.

#### Guide page 579

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 579
 
:TRIGger:LEVel:ASETup
 (see page 786)
Command Syntax :TRIGger:LEVel:ASETup
The :TRIGger:LEVel:ASETup command automatically sets the trigger levels of all 
displayed analog channels to their waveforms' 50% values.
If AC coupling is used, the trigger levels are set to 0 V.
When High and Low (dual) trigger levels are used (as with Rise/Fall Time and Runt 
triggers, for example), this command has no effect.
See Also ??":TRIGger[:EDGE]:LEVel" on page 587


<a id="trigger-level-high"></a>
### `:TRIGger:LEVel:HIGH`

Guide page: 580.

#### Guide page 580

580 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:LEVel:HIGH
 (see page 786)
Command Syntax :TRIGger:LEVel:HIGH <level>, <source>
<level> ::= 0.75 x full-scale voltage from center screen in NR3 format
for internal triggers
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :TRIGger:LEVel:HIGH command sets the high trigger voltage level voltage for 
the specified source.
Query Syntax :TRIGger:LEVel:HIGH? <source>
The :TRIGger:LEVel:HIGH? query returns the high trigger voltage level for the 
specified source.
Return Format <level><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:LEVel:LOW" on page 581
??":TRIGger[:EDGE]:SOURce" on page 590


<a id="trigger-level-low"></a>
### `:TRIGger:LEVel:LOW`

Guide page: 581.

#### Guide page 581

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 581
 
:TRIGger:LEVel:LOW
 (see page 786)
Command Syntax :TRIGger:LEVel:LOW <level>, <source>
<level> ::= 0.75 x full-scale voltage from center screen in NR3 format
for internal triggers
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :TRIGger:LEVel:LOW command sets the low trigger voltage level voltage for 
the specified source.
Query Syntax :TRIGger:LEVel:LOW? <source>
The :TRIGger:LEVel:LOW? query returns the low trigger voltage level for the 
specified source.
Return Format <level><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:LEVel:HIGH" on page 580
??":TRIGger[:EDGE]:SOURce" on page 590


<a id="trigger-mode"></a>
### `:TRIGger:MODE`

Guide page: 582.

#### Guide page 582

582 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:MODE
 (see page 786)
Command Syntax :TRIGger:MODE <mode>
<mode> ::= {EDGE | GLITch | PATTern | SHOLd | TRANsition | TV | SBUS1}
The :TRIGger:MODE command selects the trigger mode (trigger type).
Query Syntax :TRIGger:MODE?
The :TRIGger:MODE? query returns the current trigger mode. If the 
:TIMebase:MODE is ROLL or XY, the query returns "NONE".
Return Format <mode><NL>
<mode> ::= {EDGE | GLIT | PATT | SHOL | TRAN | TV | SBUS1}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:SWEep" on page 584
??":TIMebase:MODE" on page 563
Example Code ' TRIGGER_MODE - Set the trigger mode to EDGE.
myScope.WriteString ":TRIGger:MODE EDGE"
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795
NOTE The PATTern, SHOLd, and TRANsition modes are available on the DSOX1000-Series oscilloscopes only.


<a id="trigger-nreject"></a>
### `:TRIGger:NREJect`

Guide page: 583.

#### Guide page 583

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 583
 
:TRIGger:NREJect
 (see page 786)
Command Syntax :TRIGger:NREJect <value>
<value> ::= {{0 | OFF} | {1 | ON}}
The :TRIGger:NREJect command turns the noise reject filter off and on. When the 
noise reject filter is on, the trigger circuitry is less sensitive to noise but may 
require a greater amplitude waveform to trigger the oscilloscope. This command is 
not valid in TV trigger mode.
Query Syntax :TRIGger:NREJect?
The :TRIGger:NREJect? query returns the current noise reject filter mode.
Return Format <value><NL>
<value> ::= {0 | 1}
See Also ??"Introduction to :TRIGger Commands" on page 573


<a id="trigger-sweep"></a>
### `:TRIGger:SWEep`

Guide page: 584.

#### Guide page 584

584 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:SWEep
 (see page 786)
Command Syntax :TRIGger:SWEep <sweep>
<sweep> ::= {AUTO | NORMal}
The :TRIGger:SWEep command selects the trigger sweep mode.
When AUTO sweep mode is selected, a baseline is displayed in the absence of a 
signal. If a signal is present but the oscilloscope is not triggered, the 
unsynchronized signal is displayed instead of a baseline.
When NORMal sweep mode is selected and no trigger is present, the instrument 
does not sweep, and the data acquired on the previous trigger remains on the 
screen.
Query Syntax :TRIGger:SWEep?
The :TRIGger:SWEep? query returns the current trigger sweep mode.
Return Format <sweep><NL>
<sweep> ::= current trigger sweep mode
See Also ??"Introduction to :TRIGger Commands" on page 573
NOTE This feature is called "Mode" on the instrument's front panel.


<a id="trigger-edge-commands"></a>
### `:TRIGger[:EDGE] Commands`

Guide page: 585.

#### Guide page 585

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 585
 
:TRIGger[:EDGE] Commands
Table 78 :TRIGger[:EDGE] Commands Summary
Command Query Options and Query Returns
:TRIGger[:EDGE]:COUPl
ing {AC | DC | 
LFReject} (see 
page 586)
:TRIGger[:EDGE]:COUPl
ing? (see page 586)
{AC | DC | LFReject}
:TRIGger[:EDGE]:LEVel 
<level> [,<source>] 
(see page 587)
:TRIGger[:EDGE]:LEVel
? [<source>] (see 
page 587)
For internal triggers, <level> 
::= .75 x full-scale voltage from 
center screen in NR3 format.
For external triggers, <level> 
::= 簣(external range setting) in 
NR3 format.
<source> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:TRIGger[:EDGE]:REJec
t {OFF | LFReject | 
HFReject} (see 
page 588)
:TRIGger[:EDGE]:REJec
t? (see page 588)
{OFF | LFReject | HFReject}
:TRIGger[:EDGE]:SLOPe 
<polarity> (see 
page 589)
:TRIGger[:EDGE]:SLOPe
? (see page 589)
<polarity> ::= {POSitive | 
NEGative | EITHer | ALTernate}
:TRIGger[:EDGE]:SOURc
e <source> (see 
page 590)
:TRIGger[:EDGE]:SOURc
e? (see page 590)
<source> ::= {CHANnel<n> | 
EXTernal | LINE | WGEN}
<n> ::= 1 to (# analog channels) 
in NR1 format


<a id="trigger-edge-coupling"></a>
### `:TRIGger[:EDGE]:COUPling`

Guide page: 586.

#### Guide page 586

586 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger[:EDGE]:COUPling
 (see page 786)
Command Syntax :TRIGger[:EDGE]:COUPling <coupling>
<coupling> ::= {AC | DC | LFReject}
The :TRIGger[:EDGE]:COUPling command sets the input coupling for the selected 
trigger sources. The coupling can be set to AC, DC, or LFReject.
??AC coupling places a high-pass filter (10 Hz for analog channels, and 3.5 Hz for 
all External trigger inputs) in the trigger path, removing dc offset voltage from 
the trigger waveform. Use AC coupling to get a stable edge trigger when your 
waveform has a large dc offset.
??LFReject coupling places a 50 KHz high-pass filter in the trigger path.
??DC coupling allows dc and ac signals into the trigger path.
Query Syntax :TRIGger[:EDGE]:COUPling?
The :TRIGger[:EDGE]:COUPling? query returns the current coupling selection.
Return Format <coupling><NL>
<coupling> ::= {AC | DC | LFR}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger[:EDGE]:REJect" on page 588
NOTE The :TRIGger[:EDGE]:COUPling and the :TRIGger[:EDGE]:REJect selections are coupled. Changing the setting of the :TRIGger[:EDGE]:REJect can change the COUPling setting.


<a id="trigger-edge-level"></a>
### `:TRIGger[:EDGE]:LEVel`

Guide page: 587.

#### Guide page 587

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 587
 
:TRIGger[:EDGE]:LEVel
 (see page 786)
Command Syntax :TRIGger[:EDGE]:LEVel <level>
<level> ::= <level>[,<source>]
<level> ::= 0.75 x full-scale voltage from center screen in NR3 format
for internal triggers
<level> ::= 簣(external range setting) in NR3 format
for external triggers
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :TRIGger[:EDGE]:LEVel command sets the trigger level voltage for the active 
trigger source.
Query Syntax :TRIGger[:EDGE]:LEVel? [<source>]
The :TRIGger[:EDGE]:LEVel? query returns the trigger level of the current trigger 
source.
Return Format <level><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger[:EDGE]:SOURce" on page 590
??":EXTernal:RANGe" on page 257
NOTE If the optional source is specified and is not the active source, the level on the active source is not affected and the active source is not changed.


<a id="trigger-edge-reject"></a>
### `:TRIGger[:EDGE]:REJect`

Guide page: 588.

#### Guide page 588

588 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger[:EDGE]:REJect
 (see page 786)
Command Syntax :TRIGger[:EDGE]:REJect <reject>
<reject> ::= {OFF | LFReject | HFReject}
The :TRIGger[:EDGE]:REJect command turns the low-frequency or high-frequency 
reject filter on or off. You can turn on one of these filters at a time.
??The high frequency reject filter adds a 50 kHz low-pass filter in the trigger path 
to remove high frequency components from the trigger waveform. Use the high 
frequency reject filter to remove high-frequency noise, such as AM or FM 
broadcast stations, from the trigger path.
??The low frequency reject filter adds a 50 kHz high-pass filter in series with the 
trigger waveform to remove any unwanted low frequency components from a 
trigger waveform, such as power line frequencies, that can interfere with proper 
triggering.
Query Syntax :TRIGger[:EDGE]:REJect?
The :TRIGger[:EDGE]:REJect? query returns the current status of the reject filter.
Return Format <reject><NL>
<reject> ::= {OFF | LFR | HFR}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:HFReject" on page 577
??":TRIGger[:EDGE]:COUPling" on page 586
NOTE The :TRIGger[:EDGE]:REJect and the :TRIGger[:EDGE]:COUPling selections are coupled. Changing the setting of the :TRIGger[:EDGE]:COUPling can change the COUPling setting.


<a id="trigger-edge-slope"></a>
### `:TRIGger[:EDGE]:SLOPe`

Guide page: 589.

#### Guide page 589

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 589
 
:TRIGger[:EDGE]:SLOPe
 (see page 786)
Command Syntax :TRIGger[:EDGE]:SLOPe <slope>
<slope> ::= {NEGative | POSitive | EITHer | ALTernate}
The :TRIGger[:EDGE]:SLOPe command specifies the slope of the edge for the 
trigger. The SLOPe command is not valid in TV trigger mode. Instead, use 
:TRIGger:TV:POLarity to set the polarity in TV trigger mode.
Query Syntax :TRIGger[:EDGE]:SLOPe?
The :TRIGger[:EDGE]:SLOPe? query returns the current trigger slope.
Return Format <slope><NL>
<slope> ::= {NEG | POS | EITH | ALT}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:TV:POLarity" on page 618
Example Code ' TRIGGER_EDGE_SLOPE - Sets the slope of the edge for the trigger.
' Set the slope to positive.
myScope.WriteString ":TRIGGER:EDGE:SLOPE POSITIVE"
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="trigger-edge-source"></a>
### `:TRIGger[:EDGE]:SOURce`

Guide page: 590.

#### Guide page 590

590 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger[:EDGE]:SOURce
 (see page 786)
Command Syntax :TRIGger[:EDGE]:SOURce <source>
<source> ::= {CHANnel<n> | EXTernal | LINE | WGEN}
<n> ::= 1 to (# analog channels) in NR1 format
The :TRIGger[:EDGE]:SOURce command selects the input that produces the 
trigger.
??EXTernal ??triggers on the rear panel EXT TRIG IN signal.
??LINE ??triggers at the 50% level of the rising or falling edge of the AC power 
source signal.
??WGEN ??triggers at the 50% level of the rising edge of the waveform generator 
output signal. This option is not available when the DC or NOISe waveforms are 
selected.
Query Syntax :TRIGger[:EDGE]:SOURce?
The :TRIGger[:EDGE]:SOURce? query returns the current source. If all channels are 
off, the query returns "NONE."
Return Format <source><NL>
<source> ::= {CHAN<n> | EXT | LINE | WGEN | NONE}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
Example Code ' TRIGGER_EDGE_SOURCE - Selects the channel that actually produces th
e
' edge trigger. Any channel can be selected.
myScope.WriteString ":TRIGger:EDGE:SOURce CHANnel1"
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="trigger-glitch-commands"></a>
### `:TRIGger:GLITch Commands`

Guide page: 591.

#### Guide page 591

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 591
 
:TRIGger:GLITch Commands
Table 79 :TRIGger:GLITch Commands Summary
Command Query Options and Query Returns
:TRIGger:GLITch:GREat
erthan 
<greater_than_time>[s
uffix] (see page 592)
:TRIGger:GLITch:GREat
erthan? (see page 592)
<greater_than_time> ::= 
floating-point number in NR3 
format
[suffix] ::= {s | ms | us | ns | 
ps}
:TRIGger:GLITch:LESSt
han 
<less_than_time>[suff
ix] (see page 593)
:TRIGger:GLITch:LESSt
han? (see page 593)
<less_than_time> ::= 
floating-point number in NR3 
format
[suffix] ::= {s | ms | us | ns | 
ps}
:TRIGger:GLITch:LEVel 
<level> [<source>] 
(see page 594)
:TRIGger:GLITch:LEVel
? (see page 594)
For internal triggers, <level> 
::= .75 x full-scale voltage from 
center screen in NR3 format.
For external triggers, <level> 
::= 簣(external range setting) in 
NR3 format.
<source> ::= {CHANnel<n> | 
EXTernal}
<n> ::= 1 to (# analog channels) 
in NR1 format
:TRIGger:GLITch:POLar
ity <polarity> (see 
page 595)
:TRIGger:GLITch:POLar
ity? (see page 595)
<polarity> ::= {POSitive | 
NEGative}
:TRIGger:GLITch:QUALi
fier <qualifier> (see 
page 596)
:TRIGger:GLITch:QUALi
fier? (see page 596)
<qualifier> ::= {GREaterthan | 
LESSthan | RANGe}
:TRIGger:GLITch:RANGe 
<less_than_time>[suff
ix], 
<greater_than_time>[s
uffix] (see page 597)
:TRIGger:GLITch:RANGe
? (see page 597)
<less_than_time> ::= 15 ns to 
10 seconds in NR3 format
<greater_than_time> ::= 10 ns to 
9.99 seconds in NR3 format
[suffix] ::= {s | ms | us | ns | 
ps}
:TRIGger:GLITch:SOURc
e <source> (see 
page 598)
:TRIGger:GLITch:SOURc
e? (see page 598)
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) 
in NR1 format


<a id="trigger-glitch-greaterthan"></a>
### `:TRIGger:GLITch:GREaterthan`

Guide page: 592.

#### Guide page 592

592 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:GLITch:GREaterthan
 (see page 786)
Command Syntax :TRIGger:GLITch:GREaterthan <greater_than_time>[<suffix>]
<greater_than_time> ::= floating-point number in NR3 format
<suffix> ::= {s | ms | us | ns | ps}
The :TRIGger:GLITch:GREaterthan command sets the minimum pulse width 
duration for the selected :TRIGger:GLITch:SOURce.
Query Syntax :TRIGger:GLITch:GREaterthan?
The :TRIGger:GLITch:GREaterthan? query returns the minimum pulse width 
duration time for :TRIGger:GLITch:SOURce.
Return Format <greater_than_time><NL>
<greater_than_time> ::= floating-point number in NR3 format.
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:GLITch:SOURce" on page 598
??":TRIGger:GLITch:QUALifier" on page 596
??":TRIGger:MODE" on page 582


<a id="trigger-glitch-lessthan"></a>
### `:TRIGger:GLITch:LESSthan`

Guide page: 593.

#### Guide page 593

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 593
 
:TRIGger:GLITch:LESSthan
 (see page 786)
Command Syntax :TRIGger:GLITch:LESSthan <less_than_time>[<suffix>]
<less_than_time> ::= floating-point number in NR3 format
<suffix> ::= {s | ms | us | ns | ps}
The :TRIGger:GLITch:LESSthan command sets the maximum pulse width duration 
for the selected :TRIGger:GLITch:SOURce.
Query Syntax :TRIGger:GLITch:LESSthan?
The :TRIGger:GLITch:LESSthan? query returns the pulse width duration time for 
:TRIGger:GLITch:SOURce.
Return Format <less_than_time><NL>
<less_than_time> ::= floating-point number in NR3 format.
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:GLITch:SOURce" on page 598
??":TRIGger:GLITch:QUALifier" on page 596
??":TRIGger:MODE" on page 582


<a id="trigger-glitch-level"></a>
### `:TRIGger:GLITch:LEVel`

Guide page: 594.

#### Guide page 594

594 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:GLITch:LEVel
 (see page 786)
Command Syntax :TRIGger:GLITch:LEVel <level_argument>
<level_argument> ::= <level>[, <source>]
<level> ::= .75 x full-scale voltage from center screen in NR3 format
for internal triggers
<level> ::= 簣(external range setting) in NR3 format
for external triggers
<source> ::= {CHANnel<n> | EXTernal}
<n> ::= 1 to (# analog channels) in NR1 format
The :TRIGger:GLITch:LEVel command sets the trigger level voltage for the active 
pulse width trigger.
Query Syntax :TRIGger:GLITch:LEVel?
The :TRIGger:GLITch:LEVel? query returns the trigger level of the current pulse 
width trigger mode. If all channels are off, the query returns "NONE."
Return Format <level_argument><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:GLITch:SOURce" on page 598
??":EXTernal:RANGe" on page 257


<a id="trigger-glitch-polarity"></a>
### `:TRIGger:GLITch:POLarity`

Guide page: 595.

#### Guide page 595

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 595
 
:TRIGger:GLITch:POLarity
 (see page 786)
Command Syntax :TRIGger:GLITch:POLarity <polarity>
<polarity> ::= {POSitive | NEGative}
The :TRIGger:GLITch:POLarity command sets the polarity for the glitch pulse width 
trigger.
Query Syntax :TRIGger:GLITch:POLarity?
The :TRIGger:GLITch:POLarity? query returns the glitch pulse width trigger 
polarity.
Return Format <polarity><NL>
<polarity> ::= {POS | NEG}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:GLITch:SOURce" on page 598


<a id="trigger-glitch-qualifier"></a>
### `:TRIGger:GLITch:QUALifier`

Guide page: 596.

#### Guide page 596

596 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:GLITch:QUALifier
 (see page 786)
Command Syntax :TRIGger:GLITch:QUALifier <operator>
<operator> ::= {GREaterthan | LESSthan | RANGe}
This command sets the mode of operation of the glitch pulse width trigger. The 
oscilloscope can trigger on a pulse width that is greater than a time value, less 
than a time value, or within a range of time values.
Query Syntax :TRIGger:GLITch:QUALifier?
The :TRIGger:GLITch:QUALifier? query returns the glitch pulse width qualifier.
Return Format <operator><NL>
<operator> ::= {GRE | LESS | RANG}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:GLITch:SOURce" on page 598
??":TRIGger:MODE" on page 582


<a id="trigger-glitch-range"></a>
### `:TRIGger:GLITch:RANGe`

Guide page: 597.

#### Guide page 597

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 597
 
:TRIGger:GLITch:RANGe
 (see page 786)
Command Syntax :TRIGger:GLITch:RANGe <less_than_time>[suffix],
<greater_than_time>[suffix]
<less_than_time> ::= (15 ns - 10 seconds) in NR3 format
<greater_than_time> ::= (10 ns - 9.99 seconds) in NR3 format
[suffix] ::= {s | ms | us | ns | ps}
The :TRIGger:GLITch:RANGe command sets the pulse width duration for the 
selected :TRIGger:GLITch:SOURce. You can enter the parameters in any order ??
the smaller value becomes the <greater_than_time> and the larger value becomes 
the <less_than_time>.
Query Syntax :TRIGger:GLITch:RANGe?
The :TRIGger:GLITch:RANGe? query returns the pulse width duration time for 
:TRIGger:GLITch:SOURce.
Return Format <less_than_time>,<greater_than_time><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:GLITch:SOURce" on page 598
??":TRIGger:GLITch:QUALifier" on page 596
??":TRIGger:MODE" on page 582


<a id="trigger-glitch-source"></a>
### `:TRIGger:GLITch:SOURce`

Guide page: 598.

#### Guide page 598

598 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:GLITch:SOURce
 (see page 786)
Command Syntax :TRIGger:GLITch:SOURce <source>
<source> ::= {DIGital<d> | CHANnel<n>}
<n> ::= 1 to (# analog channels) in NR1 format
<d> ::= 0 to (# digital channels - 1) in NR1 format
The :TRIGger:GLITch:SOURce command selects the channel that produces the 
pulse width trigger.
Query Syntax :TRIGger:GLITch:SOURce?
The :TRIGger:GLITch:SOURce? query returns the current pulse width source. If all 
channels are off, the query returns "NONE".
Return Format <source><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:GLITch:LEVel" on page 594
??":TRIGger:GLITch:POLarity" on page 595
??":TRIGger:GLITch:QUALifier" on page 596
??":TRIGger:GLITch:RANGe" on page 597
Example Code ??"Example Code" on page 590


<a id="trigger-pattern-commands"></a>
### `:TRIGger:PATTern Commands`

Guide page: 599.

#### Guide page 599

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 599
 
:TRIGger:PATTern Commands
NOTE The :TRIGger:PATTern commands are available on the DSOX1000-Series oscilloscopes only.
Table 80 :TRIGger:PATTern Commands Summary
Command Query Options and Query Returns
:TRIGger:PATTern 
<string>[,<edge_sourc
e>,<edge>] (see 
page 600)
:TRIGger:PATTern? 
(see page 600)
<string> ::= "nn...n" where n ::= 
{0 | 1 | X | R | F} when <base> = 
ASCii
<string> ::= "0xnn...n" where n 
::= {0,..,9 | A,..,F | X | $} 
when <base> = HEX
<edge_source> ::= {CHANnel<n> | 
EXTernal | NONE}
<n> ::= 1 to (# analog channels) 
in NR1 format
<edge> ::= {POSitive | NEGative}
:TRIGger:PATTern:FORM
at <base> (see 
page 602)
:TRIGger:PATTern:FORM
at? (see page 602)
<base> ::= {ASCii | HEX}
:TRIGger:PATTern:QUAL
ifier <qualifier> 
(see page 603)
:TRIGger:PATTern:QUAL
ifier? (see page 603)
<qualifier> ::= ENTered


<a id="trigger-pattern"></a>
### `:TRIGger:PATTern`

Guide page: 600.

#### Guide page 600

600 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:PATTern
 (see page 786)
Command Syntax :TRIGger:PATTern <pattern>
<pattern> ::= <string>[,<edge_source>,<edge>]
<string> ::= "nn...n" where n ::= {0 |1|X|R|F}when
<base> = ASCii
<string> ::= "0xnn...n" where n ::= {0,..,9 | A,..,F |X|$}when
<base> = HEX
<edge_source> ::= {CHANnel<n> | EXTernal | NONE}
<n> ::= 1 to (# of analog channels) in NR1 format
<edge> ::= {POSitive | NEGative}
The :TRIGger:PATTern command specifies the channel values to be used in the 
pattern trigger.
In the <string> parameter, each bit corresponds to a channel as described in the 
following table:
The format of the <string> parameter depends on the :TRIGger:PATTern:FORMat 
command setting:
??When the format is ASCii, the string looks just like the string you see on the 
oscilloscope's front panel, made up of 0, 1, X (don't care), R (rising edge), and F 
(falling edge) characters.
??When the format is HEX, the string begins with "0x" and contains hex digit 
characters or X (don't care for all four bits in the nibble).
With the hex format string, you can use the <edge_source> and <edge> 
parameters to specify an edge on one of the channels.
You can only specify an edge on one channel. When an edge is specified, the 
:TRIGger:PATTern:QUALifier does not apply.
Query Syntax :TRIGger:PATTern?
Oscilloscope Models Value and Mask Bit Assignments
2 analog + 1 external trigger input Bit 0 - external trigger input. Bits 1 and 2 - 
analog channels 2 and 1.
NOTE The optional <edge_source> and <edge> parameters should be sent together or not at all. The edge can be specified in the ASCII <string> parameter. If the edge source and edge 
parameters are used, they take precedence.

#### Guide page 601

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 601
 
The :TRIGger:PATTern? query returns the pattern string, edge source, and edge.
Return Format <string>,<edge_source>,<edge><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:PATTern:FORMat" on page 602
??":TRIGger:PATTern:QUALifier" on page 603
??":TRIGger:MODE" on page 582


<a id="trigger-pattern-format"></a>
### `:TRIGger:PATTern:FORMat`

Guide page: 602.

#### Guide page 602

602 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:PATTern:FORMat
 (see page 786)
Command Syntax :TRIGger:PATTern:FORMat <base>
<base> ::= {ASCii | HEX}
The :TRIGger:PATTern:FORMat command sets the entry (and query) number base 
used by the :TRIGger:PATTern command. The default <base> is ASCii.
Query Syntax :TRIGger:PATTern:FORMat?
The :TRIGger:PATTern:FORMat? query returns the currently set number base for 
pattern trigger patterns.
Return Format <base><NL>
<base> ::= {ASC | HEX}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:PATTern" on page 600


<a id="trigger-pattern-qualifier"></a>
### `:TRIGger:PATTern:QUALifier`

Guide page: 603.

#### Guide page 603

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 603
 
:TRIGger:PATTern:QUALifier
 (see page 786)
Command Syntax :TRIGger:PATTern:QUALifier <qualifier>
<qualifier> ::= ENTered
The :TRIGger:PATTern:QUALifier command qualifies when the trigger occurs.
In the InfiniiVision 1000 X-Series oscilloscopes, the trigger always occurs when 
the pattern is entered.
Query Syntax :TRIGger:PATTern:QUALifier?
The :TRIGger:PATTern:QUALifier? query returns the trigger duration qualifier.
Return Format <qualifier><NL>
See Also ??"Introduction to :TRIGger Commands" on page 573


<a id="trigger-shold-commands"></a>
### `:TRIGger:SHOLd Commands`

Guide page: 604.

#### Guide page 604

604 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:SHOLd Commands
NOTE The :TRIGger:SHOLd commands are available on the DSOX1000-Series oscilloscopes only.
Table 81 :TRIGger:SHOLd Commands Summary
Command Query Options and Query Returns
:TRIGger:SHOLd:SLOPe 
<slope> (see page 605)
:TRIGger:SHOLd:SLOPe? 
(see page 605)
<slope> ::= {NEGative | POSitive}
:TRIGger:SHOLd:SOURce
:CLOCk <source> (see 
page 606)
:TRIGger:SHOLd:SOURce
:CLOCk? (see page 606)
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) 
in NR1 format
:TRIGger:SHOLd:SOURce
:DATA <source> (see 
page 607)
:TRIGger:SHOLd:SOURce
:DATA? (see page 607)
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) 
in NR1 format
:TRIGger:SHOLd:TIME:H
OLD <time>[suffix] 
(see page 608)
:TRIGger:SHOLd:TIME:H
OLD? (see page 608)
<time> ::= floating-point number 
in NR3 format
[suffix] ::= {s | ms | us | ns | 
ps}
:TRIGger:SHOLd:TIME:S
ETup <time>[suffix] 
(see page 609)
:TRIGger:SHOLd:TIME:S
ETup? (see page 609)
<time> ::= floating-point number 
in NR3 format
[suffix] ::= {s | ms | us | ns | 
ps}


<a id="trigger-shold-slope"></a>
### `:TRIGger:SHOLd:SLOPe`

Guide page: 605.

#### Guide page 605

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 605
 
:TRIGger:SHOLd:SLOPe
 (see page 786)
Command Syntax :TRIGger:SHOLd:SLOPe <slope>
<slope> ::= {NEGative | POSitive}
The :TRIGger:SHOLd:SLOPe command specifies whether the rising edge or the 
falling edge of the clock signal is used.
Query Syntax :TRIGger:SHOLd:SLOPe?
The :TRIGger:SHOLd:SLOPe? query returns the current rising or falling edge 
setting.
Return Format <slope><NL>
<slope> ::= {NEG | POS}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:SHOLd:SOURce:CLOCk" on page 606
??":TRIGger:SHOLd:SOURce:DATA" on page 607


<a id="trigger-shold-source-clock"></a>
### `:TRIGger:SHOLd:SOURce:CLOCk`

Guide page: 606.

#### Guide page 606

606 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:SHOLd:SOURce:CLOCk
 (see page 786)
Command Syntax :TRIGger:SHOLd:SOURce:CLOCk <source>
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) in NR1 format
The :TRIGger:SHOLd:SOURce:CLOCk command selects the input channel probing 
the clock signal.
Query Syntax :TRIGger:SHOLd:SOURce:CLOCk?
The :TRIGger:SHOLd:SOURce:CLOCk? query returns the currently set clock signal 
source.
Return Format <source><NL>
<source> ::= {CHAN<n>}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:SHOLd:SLOPe" on page 605


<a id="trigger-shold-source-data"></a>
### `:TRIGger:SHOLd:SOURce:DATA`

Guide page: 607.

#### Guide page 607

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 607
 
:TRIGger:SHOLd:SOURce:DATA
 (see page 786)
Command Syntax :TRIGger:SHOLd:SOURce:DATA <source>
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) in NR1 format
The :TRIGger:SHOLd:SOURce:DATA command selects the input channel probing 
the data signal.
Query Syntax :TRIGger:SHOLd:SOURce:DATA?
The :TRIGger:SHOLd:SOURce:DATA? query returns the currently set data signal 
source.
Return Format <source><NL>
<source> ::= {CHAN<n>}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:SHOLd:SLOPe" on page 605


<a id="trigger-shold-time-hold"></a>
### `:TRIGger:SHOLd:TIME:HOLD`

Guide page: 608.

#### Guide page 608

608 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:SHOLd:TIME:HOLD
 (see page 786)
Command Syntax :TRIGger:SHOLd:TIME:HOLD <time>[suffix]
<time> ::= floating-point number in NR3 format
[suffix] ::= {s | ms | us | ns | ps}
The :TRIGger:SHOLd:TIME:HOLD command sets the hold time.
Query Syntax :TRIGger:SHOLd:TIME:HOLD?
The :TRIGger:SHOLd:TIME:HOLD? query returns the currently specified hold time.
Return Format <time><NL>
<time> ::= floating-point number in NR3 format
See Also ??"Introduction to :TRIGger Commands" on page 573


<a id="trigger-shold-time-setup"></a>
### `:TRIGger:SHOLd:TIME:SETup`

Guide page: 609.

#### Guide page 609

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 609
 
:TRIGger:SHOLd:TIME:SETup
 (see page 786)
Command Syntax :TRIGger:SHOLd:TIME:SETup <time>[suffix]
<time> ::= floating-point number in NR3 format
[suffix] ::= {s | ms | us | ns | ps}
The :TRIGger:SHOLd:TIME:SETup command sets the setup time.
Query Syntax :TRIGger:SHOLd:TIME:SETup?
The :TRIGger:SHOLd:TIME:SETup? query returns the currently specified setup 
time.
Return Format <time><NL>
<time> ::= floating-point number in NR3 format
See Also ??"Introduction to :TRIGger Commands" on page 573


<a id="trigger-transition-commands"></a>
### `:TRIGger:TRANsition Commands`

Guide page: 610.

#### Guide page 610

610 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:TRANsition Commands
The :TRIGger:TRANsition commands set the rise/fall time trigger options.
NOTE The :TRIGger:TRANsition commands are available on the DSOX1000-Series oscilloscopes only.
Table 82 :TRIGger:TRANsition Commands Summary
Command Query Options and Query Returns
:TRIGger:TRANsition:Q
UALifier <qualifier> 
(see page 611)
:TRIGger:TRANsition:Q
UALifier? (see 
page 611)
<qualifier> ::= {GREaterthan | 
LESSthan}
:TRIGger:TRANsition:S
LOPe <slope> (see 
page 612)
:TRIGger:TRANsition:S
LOPe? (see page 612)
<slope> ::= {NEGative | POSitive}
:TRIGger:TRANsition:S
OURce <source> (see 
page 613)
:TRIGger:TRANsition:S
OURce? (see page 613)
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) 
in NR1 format
:TRIGger:TRANsition:T
IME <time>[suffix] 
(see page 614)
:TRIGger:TRANsition:T
IME? (see page 614)
<time> ::= floating-point number 
in NR3 format
[suffix] ::= {s | ms | us | ns | 
ps}


<a id="trigger-transition-qualifier"></a>
### `:TRIGger:TRANsition:QUALifier`

Guide page: 611.

#### Guide page 611

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 611
 
:TRIGger:TRANsition:QUALifier
 (see page 786)
Command Syntax :TRIGger:TRANsition:QUALifier <qualifier>
<qualifier> ::= {GREaterthan | LESSthan}
The :TRIGger:TRANsition:QUALifier command specifies whether you are looking for 
rise/fall times greater than or less than a certain time value. The time value is set 
using the :TRIGger:TRANsition:TIME command.
Query Syntax :TRIGger:TRANsition:QUALifier?
The :TRIGger:TRANsition:QUALifier? query returns the current rise/fall time trigger 
qualifier setting.
Return Format <qualifier><NL>
<qualifier> ::= {GRE | LESS}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:TRANsition:TIME" on page 614
??":TRIGger:MODE" on page 582


<a id="trigger-transition-slope"></a>
### `:TRIGger:TRANsition:SLOPe`

Guide page: 612.

#### Guide page 612

612 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:TRANsition:SLOPe
 (see page 786)
Command Syntax :TRIGger:TRANsition:SLOPe <slope>
<slope> ::= {NEGative | POSitive}
The :TRIGger:TRANsition:SLOPe command specifies a POSitive rising edge or a 
NEGative falling edge.
Query Syntax :TRIGger:TRANsition:SLOPe?
The :TRIGger:TRANsition:SLOPe? query returns the current rise/fall time trigger 
slope setting.
Return Format <slope><NL>
<slope> ::= {NEG | POS}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:TRANsition:SOURce" on page 613


<a id="trigger-transition-source"></a>
### `:TRIGger:TRANsition:SOURce`

Guide page: 613.

#### Guide page 613

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 613
 
:TRIGger:TRANsition:SOURce
 (see page 786)
Command Syntax :TRIGger:TRANsition:SOURce <source>
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) in NR1 format
The :TRIGger:TRANsition:SOURce command selects the channel used to produce 
the trigger.
Query Syntax :TRIGger:TRANsition:SOURce?
The :TRIGger:TRANsition:SOURce? query returns the current transition trigger 
source.
Return Format <source><NL>
<source> ::= {CHAN<n>}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:TRANsition:SLOPe" on page 612


<a id="trigger-transition-time"></a>
### `:TRIGger:TRANsition:TIME`

Guide page: 614.

#### Guide page 614

614 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:TRANsition:TIME
 (see page 786)
Command Syntax :TRIGger:TRANsition:TIME <time>[suffix]
<time> ::= floating-point number in NR3 format
[suffix] ::= {s | ms | us | ns | ps}
The :TRIGger:TRANsition:TIME command sets the time value for rise/fall time 
triggers. You also use the :TRIGger:TRANsition:QUALifier command to specify 
whether you are triggering on times greater than or less than this time value.
Query Syntax :TRIGger:TRANsition:TIME?
The :TRIGger:TRANsition:TIME? query returns the current rise/fall time trigger 
time value.
Return Format <time><NL>
<time> ::= floating-point number in NR3 format
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:TRANsition:QUALifier" on page 611


<a id="trigger-tv-commands"></a>
### `:TRIGger:TV Commands`

Guide page: 615.

#### Guide page 615

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 615
 
:TRIGger:TV Commands
Table 83 :TRIGger:TV Commands Summary
Command Query Options and Query Returns
:TRIGger:TV:LINE 
<line number> (see 
page 616)
:TRIGger:TV:LINE? 
(see page 616)
<line number> ::= integer in NR1 
format
:TRIGger:TV:MODE <tv 
mode> (see page 617)
:TRIGger:TV:MODE? 
(see page 617)
<tv mode> ::= {FIEld1 | FIEld2 | 
AFIelds | ALINes | LFIeld1 | 
LFIeld2 | LALTernate}
:TRIGger:TV:POLarity 
<polarity> (see 
page 618)
:TRIGger:TV:POLarity? 
(see page 618)
<polarity> ::= {POSitive | 
NEGative}
:TRIGger:TV:SOURce 
<source> (see 
page 619)
:TRIGger:TV:SOURce? 
(see page 619)
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) 
in NR1 format
:TRIGger:TV:STANdard 
<standard> (see 
page 620)
:TRIGger:TV:STANdard? 
(see page 620)
<standard> ::= {NTSC | PAL | PALM 
| SECam}


<a id="trigger-tv-line"></a>
### `:TRIGger:TV:LINE`

Guide page: 616.

#### Guide page 616

616 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:TV:LINE
 (see page 786)
Command Syntax :TRIGger:TV:LINE <line_number>
<line_number> ::= integer in NR1 format
The :TRIGger:TV:LINE command allows triggering on a specific line of video. The 
line number limits vary with the standard and mode, as shown in the following 
table.
Query Syntax :TRIGger:TV:LINE?
The :TRIGger:TV:LINE? query returns the current TV trigger line number setting.
Return Format <line_number><NL>
<line_number>::= integer in NR1 format
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:TV:STANdard" on page 620
??":TRIGger:TV:MODE" on page 617
Table 84 TV Trigger Line Number Limits
TV Standard Mode
LFIeld1 LFIeld2 LALTernate
NTSC 1 to 263 1 to 262 1 to 262
PAL 1 to 313 314 to 625 1 to 312
PAL-M 1 to 263 264 to 525 1 to 262
SECAM 1 to 313 314 to 625 1 to 312


<a id="trigger-tv-mode"></a>
### `:TRIGger:TV:MODE`

Guide page: 617.

#### Guide page 617

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 617
 
:TRIGger:TV:MODE
 (see page 786)
Command Syntax :TRIGger:TV:MODE <mode>
<mode> ::= {FIEld1 | FIEld2 | AFIelds | ALINes
| LFIeld1 | LFIeld2 | LALTernate}
The :TRIGger:TV:MODE command selects the TV trigger mode and field.
Old forms for <mode> are accepted:
Query Syntax :TRIGger:TV:MODE?
The :TRIGger:TV:MODE? query returns the TV trigger mode.
Return Format <value><NL>
<value> ::= {FIE1 | FIE2 | AFI | ALIN | LFI1 | LFI2 | LALT}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:TV:STANdard" on page 620
??":TRIGger:MODE" on page 582
<mode> Old Forms Accepted
FIEld1 F1
FIEld2 F2
AFIelds ALLFields, ALLFLDS
ALINes ALLLines
LFIeld1 LINEF1, LINEFIELD1
LFIeld2 LINEF2, LINEFIELD2
LALTernate LINEAlt


<a id="trigger-tv-polarity"></a>
### `:TRIGger:TV:POLarity`

Guide page: 618.

#### Guide page 618

618 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:TV:POLarity
 (see page 786)
Command Syntax :TRIGger:TV:POLarity <polarity>
<polarity> ::= {POSitive | NEGative}
The :TRIGger:TV:POLarity command sets the polarity for the TV trigger.
Query Syntax :TRIGger:TV:POLarity?
The :TRIGger:TV:POLarity? query returns the TV trigger polarity.
Return Format <polarity><NL>
<polarity> ::= {POS | NEG}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:TV:SOURce" on page 619


<a id="trigger-tv-source"></a>
### `:TRIGger:TV:SOURce`

Guide page: 619.

#### Guide page 619

:TRIGger Commands 27
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 619
 
:TRIGger:TV:SOURce
 (see page 786)
Command Syntax :TRIGger:TV:SOURce <source>
<source> ::= {CHANnel<n>}
<n> ::= 1 to (# analog channels) in NR1 format
The :TRIGger:TV:SOURce command selects the channel used to produce the 
trigger.
Query Syntax :TRIGger:TV:SOURce?
The :TRIGger:TV:SOURce? query returns the current TV trigger source.
Return Format <source><NL>
<source> ::= {CHAN<n>}
See Also ??"Introduction to :TRIGger Commands" on page 573
??":TRIGger:MODE" on page 582
??":TRIGger:TV:POLarity" on page 618
Example Code ??"Example Code" on page 590


<a id="trigger-tv-standard"></a>
### `:TRIGger:TV:STANdard`

Guide page: 620.

#### Guide page 620

620 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
27 :TRIGger Commands
 
:TRIGger:TV:STANdard
 (see page 786)
Command Syntax :TRIGger:TV:STANdard <standard>
<standard> ::= {NTSC | PALM | PAL | SECam}
The :TRIGger:TV:STANdard command selects the video standard:
?﹫TSC
?㎜AL
?㎜AL-M
?㏎ECAM
Query Syntax :TRIGger:TV:STANdard?
The :TRIGger:TV:STANdard? query returns the current TV trigger standard setting.
Return Format <standard><NL>
<standard> ::= {NTSC | PALM | PAL | SEC}

#### Guide page 621

621
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
28 :WAVeform Commands
Provide access to waveform data. See "Introduction to :WAVeform Commands" 
on page 623.
Table 85 :WAVeform Commands Summary
Command Query Options and Query Returns
:WAVeform:BYTeorder 
<value> (see page 628)
:WAVeform:BYTeorder? 
(see page 628)
<value> ::= {LSBFirst | MSBFirst}
n/a :WAVeform:COUNt? (see 
page 629)
<count> ::= an integer from 1 to 
65536 in NR1 format
n/a :WAVeform:DATA? (see 
page 630)
<binary block length bytes>, 
<binary data>
For example, to transmit 1000 
bytes of data, the syntax would 
be: #800001000<1000 bytes of 
data><NL>
8 is the number of digits that 
follow
00001000 is the number of bytes 
to be transmitted
<1000 bytes of data> is the 
actual data
:WAVeform:FORMat 
<value> (see page 632)
:WAVeform:FORMat? 
(see page 632)
<value> ::= {WORD | BYTE | ASCII}
:WAVeform:POINts 
<# points> (see 
page 633)
:WAVeform:POINts? 
(see page 633)
<# points> ::= {100 | 250 | 500 | 
1000 | <points_mode>} if waveform 
points mode is NORMal
<# points> ::= {100 | 250 | 500 | 
1000 | 2000 ... 8000000 in 1-2-5 
sequence | <points_mode>} if 
waveform points mode is MAXimum 
or RAW
<points_mode> ::= {NORMal | 
MAXimum | RAW}

#### Guide page 622

622 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:POINts:MODE 
<points_mode> (see 
page 635)
:WAVeform:POINts:MODE
? (see page 635)
<points_mode> ::= {NORMal | 
MAXimum | RAW}
n/a :WAVeform:PREamble? 
(see page 637)
<preamble_block> ::= <format 
NR1>, <type NR1>,<points 
NR1>,<count NR1>, <xincrement 
NR3>, <xorigin NR3>, <xreference 
NR1>,<yincrement NR3>, <yorigin 
NR3>, <yreference NR1>
<format> ::= an integer in NR1 
format:
? 0 for BYTE format
? 1 for WORD format
? 2 for ASCii format
<type> ::= an integer in NR1 
format:
? 0 for NORMal type
? 1 for PEAK detect type
? 3 for AVERage type
? 4 for HRESolution type
<count> ::= Average count, or 1 
if PEAK detect type or NORMal; an 
integer in NR1 format
n/a :WAVeform:SEGMented:C
OUNt? (see page 640)
<count> ::= an integer from 2 to 
1000 in NR1 format (with SGM 
license)
n/a :WAVeform:SEGMented:T
TAG? (see page 641)
<time_tag> ::= in NR3 format 
(with SGM license)
:WAVeform:SOURce 
<source> (see 
page 642)
:WAVeform:SOURce? 
(see page 642)
<source> ::= {CHANnel<n> | 
FUNCtion | MATH}
<n> ::= 1 to (# analog channels) 
in NR1 format
:WAVeform:SOURce:SUBS
ource <subsource> 
(see page 646)
:WAVeform:SOURce:SUBS
ource? (see page 646)
<subsource> ::= {{SUB0 | RX | 
MOSI} | {SUB1 | TX | MISO}}
n/a :WAVeform:TYPE? (see 
page 647)
<return_mode> ::= {NORM | PEAK | 
AVER | HRES}
:WAVeform:UNSigned 
{{0 | OFF} | {1 | 
ON}} (see page 648)
:WAVeform:UNSigned? 
(see page 648)
{0 | 1}
Table 85 :WAVeform Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 623

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 623
 
Introduction to
:WAVeform
Commands
The WAVeform subsystem is used to transfer data to a controller from the 
oscilloscope waveform memories. The queries in this subsystem will only operate 
when the channel selected by :WAVeform:SOURce is on.
Waveform Data and Preamble
The waveform record is actually contained in two portions: the preamble and 
waveform data. The waveform record must be read from the oscilloscope by the 
controller using two separate commands, :WAVeform:DATA (see page 630) and 
:WAVeform:PREamble (see page 637). The waveform data is the actual data 
acquired for each point in the specified source. The preamble contains the 
information for interpreting the waveform data, which includes the number of 
points acquired, the format of acquired data, and the type of acquired data. The 
preamble also contains the X and Y increments, origins, and references for the 
acquired data, so that word and byte data can be translated to time and voltage 
values.
Data Acquisition Types
:WAVeform:VIEW <view> 
(see page 649)
:WAVeform:VIEW? (see 
page 649)
<view> ::= {MAIN}
n/a :WAVeform:XINCrement? 
(see page 650)
<return_value> ::= x-increment 
in the current preamble in NR3 
format
n/a :WAVeform:XORigin? 
(see page 651)
<return_value> ::= x-origin 
value in the current preamble in 
NR3 format
n/a :WAVeform:XREFerence? 
(see page 652)
<return_value> ::= 0 
(x-reference value in the current 
preamble in NR1 format)
n/a :WAVeform:YINCrement? 
(see page 653)
<return_value> ::= y-increment 
value in the current preamble in 
NR3 format
n/a :WAVeform:YORigin? 
(see page 654)
<return_value> ::= y-origin in 
the current preamble in NR3 
format
n/a :WAVeform:YREFerence? 
(see page 655)
<return_value> ::= y-reference 
value in the current preamble in 
NR1 format
Table 85 :WAVeform Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 624

624 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
There are four types of waveform acquisitions that can be selected for analog 
channels with the :ACQuire:TYPE command (see page 189): NORMal, AVERage, 
PEAK, and HRESolution. When the data is acquired using the :DIGitize command 
(see page 143) or :RUN command (see page 159), the data is placed in the 
channel buffer of the specified source.
Once you have acquired data with the :DIGitize command, the instrument is 
stopped. If the instrument is restarted (via the programming interface or the front 
panel), or if any instrument setting is changed, the data acquired with the :DIGitize 
command may be overwritten.You should first acquire the data with the :DIGitize 
command, then immediately read the data with the :WAVeform:DATA? query (see 
page 630) before changing any instrument setup.
A waveform record consists of either all of the acquired points or a subset of the 
acquired points. The number of points acquired may be queried using 
:ACQuire:POINts? (see page 182).
Helpful Hints:
The number of points transferred to the computer is controlled using the 
:WAVeform:POINts command (see page 633). If :WAVeform:POINts MAXimum is 
specified and the instrument is not running (stopped, in other words), all of the 
points that are displayed are transferred. This can be the full oscilloscope 
acquisition memory in some operating modes. You can ask for fewer points to 
speed data transfers and minimize controller analysis time. The :WAVeform:POINts 
may be varied even after data on a channel is acquired. However, this decimation 
may result in lost pulses and transitions. The number of points selected for transfer 
using :WAVeform:POINts must be an even divisor of 1,000 or be set to MAXimum. 
:WAVeform:POINts determines the increment between time buckets that will be 
transferred. If POINts = MAXimum, the data cannot be decimated. For example:
??:WAVeform:POINts 1000 ??returns time buckets 0, 1, 2, 3, 4 ,.., 999.
??:WAVeform:POINts 500 ??returns time buckets 0, 2, 4, 6, 8 ,.., 998.
??:WAVeform:POINts 250 ??returns time buckets 0, 4, 8, 12, 16 ,.., 996.
??:WAVeform:POINts 100 ??returns time buckets 0, 10, 20, 30, 40 ,.., 990.
Analog Channel Data
NORMal Data
Normal data consists of the last data point (hit) in each time bucket. This data is 
transmitted over the programming interface in a linear fashion starting with time 
bucket 0 and going through time bucket n - 1, where n is the number returned by 
the :WAVeform:POINts? query (see page 633). Only the magnitude values of each 
data point are transmitted. The first voltage value corresponds to the first time 
bucket on the left side of the screen and the last value corresponds to the

#### Guide page 625

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 625
 
next-to-last time bucket on the right side of the screen. Time buckets without data 
return 0. The time values for each data point correspond to the position of the data 
point in the data array. These time values are not transmitted.
AVERage Data
AVERage data consists of the average of the first n hits in a time bucket, where n is 
the value returned by the :ACQuire:COUNt query (see page 180). Time buckets 
that have fewer than n hits return the average of the data they do have. If a time 
bucket does not have any data in it, it returns 0.
This data is transmitted over the interface linearly, starting with time bucket 0 and 
proceeding through time bucket n-1, where n is the number returned by the 
:WAVeform:POINts? query (see page 633). The first value corresponds to a point at 
the left side of the screen and the last value corresponds to one point away from 
the right side of the screen. The maximum number of points that can be returned 
in average mode is 8192 unless ACQuire:COUNt has been set to 1.
PEAK Data
Peak detect display mode is used to detect glitches for time base settings of 
500 us/div and slower. In this mode, the oscilloscope can sample more data than 
it can store and display. So, when peak detect is turned on, the oscilloscope scans 
through the extra data, picks up the minimum and maximum for each time bucket, 
then stores the data in an array. Each time bucket contains two data sample.
The array is transmitted over the interface bus linearly, starting with time bucket 0 
proceeding through time bucket n-1, where n is the number returned by the 
:WAVeform:POINts? query (see page 633). In each time bucket, two values are 
transmitted, first the minimum, followed by the maximum. The first pair of values 
corresponds to the time bucket at the leftmost side of the screen. The last pair of 
values corresponds to the time bucket at the far right side of the screen. In 
:ACQuire:TYPE PEAK mode (see page 189), the value returned by the 
:WAVeform:XINCrement query (see page 650) should be doubled to find the time 
difference between the min-max pairs.
HRESolution Data
The high resolution (smoothing) mode is used to reduce noise at slower sweep 
speeds where the digitizer samples faster than needed to fill memory for the 
displayed time range.
Data Conversion
Word or byte data sent from the oscilloscope must be scaled for useful 
interpretation. The values used to interpret the data are the X and Y references, X 
and Y origins, and X and Y increments. These values are read from the waveform 
preamble. Each channel has its own waveform preamble.
In converting a data value to a voltage value, the following formula is used:
voltage = [(data value - yreference) * yincrement] + yorigin


<a id="waveform-byteorder"></a>
### `:WAVeform:BYTeorder`

Guide page: 628.

#### Guide page 628

628 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:BYTeorder
 (see page 786)
Command Syntax :WAVeform:BYTeorder <value>
<value> ::= {LSBFirst | MSBFirst}
The :WAVeform:BYTeorder command sets the output sequence of the WORD data.
??MSBFirst ??sets the most significant byte to be transmitted first.
??LSBFirst ??sets the least significant byte to be transmitted first.
This command affects the transmitting sequence only when :WAVeform:FORMat 
WORD is selected.
The default setting is MSBFirst.
Query Syntax :WAVeform:BYTeorder?
The :WAVeform:BYTeorder query returns the current output sequence.
Return Format <value><NL>
<value> ::= {LSBF | MSBF}
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:DATA" on page 630
??":WAVeform:FORMat" on page 632
??":WAVeform:PREamble" on page 637
Example Code ??"Example Code" on page 642
??"Example Code" on page 638


<a id="waveform-count"></a>
### `:WAVeform:COUNt`

Guide page: 629.

#### Guide page 629

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 629
 
:WAVeform:COUNt
 (see page 786)
Query Syntax :WAVeform:COUNt?
The :WAVeform:COUNT? query returns the count used to acquire the current 
waveform. This may differ from current values if the unit has been stopped and its 
configuration modified. For all acquisition types except average, this value is 1.
Return Format <count_argument><NL>
<count_argument> ::= an integer from 1 to 65536 in NR1 format
See Also ??"Introduction to :WAVeform Commands" on page 623
??":ACQuire:COUNt" on page 180
??":ACQuire:TYPE" on page 189


<a id="waveform-data"></a>
### `:WAVeform:DATA`

Guide page: 630.

#### Guide page 630

630 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:DATA
 (see page 786)
Query Syntax :WAVeform:DATA?
The :WAVeform:DATA query returns the binary block of sampled data points 
transmitted using the IEEE 488.2 arbitrary block data format. The binary data is 
formatted according to the settings of the :WAVeform:UNSigned, 
:WAVeform:BYTeorder, :WAVeform:FORMat, and :WAVeform:SOURce commands. 
The number of points returned is controlled by the :WAVeform:POINts command.
In BYTE or WORD waveform formats, these data values have special meaning:
??0x00 or 0x0000 ??Hole. Holes are locations where data has not yet been 
acquired.
Another situation where there can be zeros in the data, incorrectly, is when 
programming over telnet port 5024. Port 5024 provides a command prompt 
and is intended for ASCII transfers. Use telnet port 5025 instead.
??0x01 or 0x0001 ??Clipped low. These are locations where the waveform is 
clipped at the bottom of the oscilloscope display.
??0xFF or 0xFFFF ??Clipped high. These are locations where the waveform is 
clipped at the top of the oscilloscope display.
Return Format <binary block data><NL>
See Also ??For a more detailed description of the data returned for different acquisition 
types, see: "Introduction to :WAVeform Commands" on page 623
??":WAVeform:UNSigned" on page 648
??":WAVeform:BYTeorder" on page 628
??":WAVeform:FORMat" on page 632
??":WAVeform:POINts" on page 633
??":WAVeform:PREamble" on page 637
??":WAVeform:SOURce" on page 642
??":WAVeform:TYPE" on page 647
Example Code ' QUERY_WAVE_DATA - Outputs waveform data that is stored in a buffer.
' Query the oscilloscope for the waveform data.
myScope.WriteString ":WAV:DATA?"
' READ_WAVE_DATA - The wave data consists of two parts: the header,
' and the actual waveform data followed by a new line (NL) character.
' The query data has the following format:
'
' <header><waveform_data><NL>
'
' Where:

#### Guide page 631

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 631
 
' <header> = #800001000 (This is an example header)
' The "#8" may be stripped off of the header and the remaining
' numbers are the size, in bytes, of the waveform data block. The
' size can vary depending on the number of points acquired for the
' waveform. You can then read that number of bytes from the
' oscilloscope and the terminating NL character.
'
Dim lngI As Long
Dim lngDataValue As Long
varQueryResult = myScope.ReadIEEEBlock(BinaryType_UI1)
' Unsigned integer bytes.
For lngI = 0 To UBound(varQueryResult) _
Step (UBound(varQueryResult) / 20) ' 20 points.
If intBytesPerData = 2 Then
lngDataValue = varQueryResult(lngI) * 256 _
+ varQueryResult(lngI + 1) ' 16-bit value.
Else
lngDataValue = varQueryResult(lngI) ' 8-bit value.
End If
strOutput = strOutput + "Data point " + _
CStr(lngI / intBytesPerData) + ", " + _
FormatNumber((lngDataValue - lngYReference) _
* sngYIncrement + sngYOrigin) + " V,"+_
FormatNumber(((lngI / intBytesPerData - lngXReference) _
* sngXIncrement + dblXOrigin) * 1000000) + " us" + vbCrLf
Next lngI
MsgBox "Waveform data:" + vbCrLf + strOutput
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="waveform-format"></a>
### `:WAVeform:FORMat`

Guide page: 632.

#### Guide page 632

632 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:FORMat
 (see page 786)
Command Syntax :WAVeform:FORMat <value>
<value> ::= {WORD | BYTE | ASCii}
The :WAVeform:FORMat command sets the data transmission mode for waveform 
data points. This command controls how the data is formatted when sent from the 
oscilloscope.
??ASCii formatted data converts the internal integer data values to real Y-axis 
values. Values are transferred as ASCii digits in floating point notation, 
separated by commas.
ASCII formatted data is transferred ASCii text.
??WORD formatted data transfers 16-bit data as two bytes. The 
:WAVeform:BYTeorder command can be used to specify whether the upper or 
lower byte is transmitted first. The default (no command sent) is that the upper 
byte transmitted first.
??BYTE formatted data is transferred as 8-bit bytes.
Query Syntax :WAVeform:FORMat?
The :WAVeform:FORMat query returns the current output format for the transfer of 
waveform data.
Return Format <value><NL>
<value> ::= {WORD | BYTE | ASC}
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:BYTeorder" on page 628
??":WAVeform:SOURce" on page 642
??":WAVeform:DATA" on page 630
??":WAVeform:PREamble" on page 637
Example Code ??"Example Code" on page 642


<a id="waveform-points"></a>
### `:WAVeform:POINts`

Guide page: 633.

#### Guide page 633

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 633
 
:WAVeform:POINts
 (see page 786)
Command Syntax :WAVeform:POINts <# points>
<# points> ::= {100 | 250 | 500 | 1000 | <points mode>}
if waveform points mode is NORMal
<# points> ::= {100 | 250 | 500 | 1000 | 2000 | 5000 | 10000 | 20000
| 50000 | 100000 | 200000 | 500000 | 1000000
| <points mode>}
if waveform points mode is MAXimum or RAW
<points mode> ::= {NORMal | MAXimum | RAW}
The :WAVeform:POINts command sets the number of waveform points to be 
transferred with the :WAVeform:DATA? query. This value represents the points 
contained in the waveform selected with the :WAVeform:SOURce command.
For the analog sources, the records that can be transferred depend on the 
waveform points mode. The maximum number of points returned for math 
(function) waveforms is determined by the NORMal waveform points mode. See 
the :WAVeform:POINts:MODE command (see page 635) for more information.
Only data visible on the display will be returned.
Query Syntax :WAVeform:POINts?
The :WAVeform:POINts query returns the number of waveform points to be 
transferred when using the :WAVeform:DATA? query. Setting the points mode will 
affect what data is transferred (see the :WAVeform:POINts:MODE command (see 
page 635) for more information).
Return Format <# points><NL>
<# points> ::= {100 | 250 | 500 | 1000 | <maximum # points>}
if waveform points mode is NORMal
<# points> ::= {100 | 250 | 500 | 1000 | 2000 | 5000 | 10000 | 20000
| 50000 | 100000 | 200000 | 500000 | 1000000
| <maximum # points>}
if waveform points mode is MAXimum or RAW
NOTE The <points_mode> option is deprecated. Use the :WAVeform:POINts:MODE command instead.
NOTE If a full screen of data is not displayed, the number of points returned will not be 1000 or an even divisor of it.

#### Guide page 634

634 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
See Also ??"Introduction to :WAVeform Commands" on page 623
??":ACQuire:POINts" on page 182
??":WAVeform:DATA" on page 630
??":WAVeform:SOURce" on page 642
??":WAVeform:VIEW" on page 649
??":WAVeform:PREamble" on page 637
??":WAVeform:POINts:MODE" on page 635
Example Code ' WAVE_POINTS - Specifies the number of points to be transferred
' using the ":WAVeform:DATA?" query.
myScope.WriteString ":WAVeform:POINts 1000"
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="waveform-points-mode"></a>
### `:WAVeform:POINts:MODE`

Guide page: 635.

#### Guide page 635

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 635
 
:WAVeform:POINts:MODE
 (see page 786)
Command Syntax :WAVeform:POINts:MODE <points_mode>
<points_mode> ::= {NORMal | MAXimum | RAW}
The :WAVeform:POINts:MODE command sets the data record to be transferred 
with the :WAVeform:DATA? query.
For the analog sources, there are two different records that can be transferred:
??The first is the raw acquisition record. The maximum number of points available 
in this record is returned by the :ACQuire:POINts? query. The raw acquisition 
record can only be transferred when the oscilloscope is not running and can 
only be retrieved from the analog sources.
??The second is referred to as the measurement record and is a 62,500-point 
(maximum) representation of the raw acquisition record. The measurement 
record can be retrieved from any source.
If the <points_mode> is NORMal the measurement record is retrieved.
If the <points_mode> is RAW, the raw acquisition record is used. Under some 
conditions, such as when the oscilloscope is running, this data record is 
unavailable.
If the <points_mode> is MAXimum, whichever record contains the maximum 
amount of points is used. Usually, this is the raw acquisition record. But, if the raw 
acquisition record is unavailable (for example, when the oscilloscope is running), 
the measurement record may have more data. If data is being retrieved as the 
oscilloscope is stopped and as the data displayed is changing, the data being 
retrieved can switch between the measurement and raw acquisition records.
Considerations for
MAXimum or RAW
data retrieval
??The instrument must be stopped (see the :STOP command (see page 163) or 
the :DIGitize command (see page 143) in the root subsystem) in order to return 
more than the measurement record.
??:TIMebase:MODE must be set to MAIN.
??:ACQuire:TYPE must be set to NORMal or HRESolution.
??MAXimum or RAW will allow up to 100,000 points to be returned. The number 
of points returned will vary as the instrument's configuration is changed. Use 
the :WAVeform:POINts? MAXimum query to determine the maximum number of 
points that can be retrieved at the current settings.
Query Syntax :WAVeform:POINts:MODE?
The :WAVeform:POINts:MODE? query returns the current points mode. Setting the 
points mode will affect what data is transferred. See the discussion above.
Return Format <points_mode><NL>

#### Guide page 636

636 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
<points_mode> ::= {NORMal | MAXimum | RAW}
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:DATA" on page 630
??":ACQuire:POINts" on page 182
??":WAVeform:VIEW" on page 649
??":WAVeform:PREamble" on page 637
??":WAVeform:POINts" on page 633
??":TIMebase:MODE" on page 563
??":ACQuire:TYPE" on page 189
??":ACQuire:COUNt" on page 180


<a id="waveform-preamble"></a>
### `:WAVeform:PREamble`

Guide page: 637.

#### Guide page 637

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 637
 
:WAVeform:PREamble
 (see page 786)
Query Syntax :WAVeform:PREamble?
The :WAVeform:PREamble query requests the preamble information for the 
selected waveform source. The preamble data contains information concerning 
the vertical and horizontal scaling of the data of the corresponding channel.
Return Format <preamble_block><NL>
<preamble_block> ::= <format 16-bit NR1>,
<type 16-bit NR1>,
<points 32-bit NR1>,
<count 32-bit NR1>,
<xincrement 64-bit floating point NR3>,
<xorigin 64-bit floating point NR3>,
<xreference 32-bit NR1>,
<yincrement 32-bit floating point NR3>,
<yorigin 32-bit floating point NR3>,
<yreference 32-bit NR1>
<format> ::= 0 for BYTE format, 1 for WORD format, 4 for ASCii format;
an integer in NR1 format (format set by :WAVeform:FORMat).
<type> ::= 2 for AVERage type, 0 for NORMal type, 1 for PEAK detect
type; an integer in NR1 format (type set by :ACQuire:TYPE).
<count> ::= Average count or 1 if PEAK or NORMal; an integer in NR1
format (count set by :ACQuire:COUNt).
See Also ??"Introduction to :WAVeform Commands" on page 623
Y origin (V)
Y increment =
voltage of 1 Vstep
Y reference = #Vsteps / 2
X origin (t)
X increment (t) = time between successive points
X reference = 0
Delay = (#points / 2) * Xincrement + Xorigin
Offset
#Vsteps =
65536 (if format = WORD)
256 (if format = BYTE)

#### Guide page 638

638 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
??":ACQuire:COUNt" on page 180
??":ACQuire:POINts" on page 182
??":ACQuire:TYPE" on page 189
??":DIGitize" on page 143
??":WAVeform:COUNt" on page 629
??":WAVeform:DATA" on page 630
??":WAVeform:FORMat" on page 632
??":WAVeform:POINts" on page 633
??":WAVeform:TYPE" on page 647
??":WAVeform:XINCrement" on page 650
??":WAVeform:XORigin" on page 651
??":WAVeform:XREFerence" on page 652
??":WAVeform:YINCrement" on page 653
??":WAVeform:YORigin" on page 654
??":WAVeform:YREFerence" on page 655
Example Code ' GET_PREAMBLE - The preamble block contains all of the current
' WAVEFORM settings. It is returned in the form <preamble_block><NL>
' where <preamble_block> is:
' FORMAT : int16-0=BYTE, 1 = WORD, 4 = ASCII.
' TYPE : int16-0=NORMAL, 1 = PEAK DETECT, 2 = AVERAGE
' POINTS : int32 - number of data points transferred.
' COUNT : int32-1andisalways1.
' XINCREMENT : float64 - time difference between data points.
' XORIGIN : float64 - always the first data point in memory.
' XREFERENCE : int32 - specifies the data point associated with
' x-origin.
' YINCREMENT : float32 - voltage diff between data points.
' YORIGIN : float32 - value is the voltage at center screen.
' YREFERENCE : int32 - specifies the data point where y-origin
' occurs.
Dim Preamble()
Dim intFormat As Integer
Dim intType As Integer
Dim lngPoints As Long
Dim lngCount As Long
Dim dblXIncrement As Double
Dim dblXOrigin As Double
Dim lngXReference As Long
Dim sngYIncrement As Single
Dim sngYOrigin As Single
Dim lngYReference As Long
Dim strOutput As String
myScope.WriteString ":WAVEFORM:PREAMBLE?" ' Query for the preamble.
Preamble() = myScope.ReadList ' Read preamble information.
intFormat = Preamble(0)
intType = Preamble(1)

#### Guide page 639

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 639
 
lngPoints = Preamble(2)
lngCount = Preamble(3)
dblXIncrement = Preamble(4)
dblXOrigin = Preamble(5)
lngXReference = Preamble(6)
sngYIncrement = Preamble(7)
sngYOrigin = Preamble(8)
lngYReference = Preamble(9)
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="waveform-segmented-count"></a>
### `:WAVeform:SEGMented:COUNt`

Guide page: 640.

#### Guide page 640

640 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:SEGMented:COUNt
 (see page 786)
Query Syntax :WAVeform:SEGMented:COUNt?
The :WAVeform:SEGMented:COUNt query returns the number of memory 
segments in the acquired data. You can use the :WAVeform:SEGMented:COUNt? 
query while segments are being acquired (although :DIGitize blocks subsequent 
queries until the full segmented acquisition is complete).
The segmented memory acquisition mode is enabled with the :ACQuire:MODE 
command. The number of segments to acquire is set using the 
:ACQuire:SEGMented:COUNt command, and data is acquired using the :DIGitize, 
:SINGle, or :RUN commands.
Return Format <count> ::= an integer from 2 to 1000 in NR1 format (count set by
:ACQuire:SEGMented:COUNt).
See Also ??":ACQuire:MODE" on page 181
??":ACQuire:SEGMented:COUNt" on page 184
??":DIGitize" on page 143
??":SINGle" on page 161
??":RUN" on page 159
??"Introduction to :WAVeform Commands" on page 623
Example Code ??"Example Code" on page 185
NOTE Segmented memory is available on the DSOX1000-Series oscilloscope models that have the SGM license.


<a id="waveform-segmented-ttag"></a>
### `:WAVeform:SEGMented:TTAG`

Guide page: 641.

#### Guide page 641

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 641
 
:WAVeform:SEGMented:TTAG
 (see page 786)
Query Syntax :WAVeform:SEGMented:TTAG?
The :WAVeform:SEGMented:TTAG? query returns the time tag of the currently 
selected segmented memory index. The index is selected using the 
:ACQuire:SEGMented:INDex command.
Return Format <time_tag> ::= in NR3 format
See Also ??":ACQuire:SEGMented:INDex" on page 185
??"Introduction to :WAVeform Commands" on page 623
Example Code ??"Example Code" on page 185
NOTE Segmented memory is available on the DSOX1000-Series oscilloscope models that have the SGM license.


<a id="waveform-source"></a>
### `:WAVeform:SOURce`

Guide page: 642.

#### Guide page 642

642 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:SOURce
 (see page 786)
Command Syntax :WAVeform:SOURce <source>
<source> ::= {CHANnel<n> | FUNCtion | MATH | FFT | WMEMory<r> | ABUS
| EXT}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= {1 | 2}
The :WAVeform:SOURce command selects the analog channel, function, or 
reference waveform to be used as the source for the :WAVeform commands.
Function capabilities include add, subtract, multiply, and FFT (Fast Fourier 
Transform) operations.
Query Syntax :WAVeform:SOURce?
The :WAVeform:SOURce? query returns the currently selected source for the 
WAVeform commands.
Return Format <source><NL>
<source> ::= {CHAN<n> | FUNC | FFT | WMEM<r> | ABUS | EXT}
<n> ::= 1 to (# analog channels) in NR1 format
<r> ::= {1 | 2}
See Also ??"Introduction to :WAVeform Commands" on page 623
??":DIGitize" on page 143
??":WAVeform:FORMat" on page 632
??":WAVeform:BYTeorder" on page 628
??":WAVeform:DATA" on page 630
??":WAVeform:PREamble" on page 637
Example Code ' WAVEFORM_DATA - To obtain waveform data, you must specify the
' WAVEFORM parameters for the waveform data prior to sending the
' ":WAVEFORM:DATA?" query. Once these parameters have been sent,
' the waveform data and the preamble can be read.
'
' WAVE_SOURCE - Selects the channel to be used as the source for
' the waveform commands.
myScope.WriteString ":WAVEFORM:SOURCE CHAN1"
NOTE MATH is an alias for FUNCtion. The :WAVeform:SOURce? Query returns FUNC if the source is FUNCtion or MATH.

#### Guide page 643

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 643
 
' WAVE_POINTS - Specifies the number of points to be transferred
' using the ":WAVEFORM:DATA?" query.
myScope.WriteString ":WAVEFORM:POINTS 1000"
' WAVE_FORMAT - Sets the data transmission mode for the waveform
' data output. This command controls whether data is formatted in
' a word or byte format when sent from the oscilloscope.
Dim lngVSteps As Long
Dim intBytesPerData As Integer
' Data in range 0 to 65535.
myScope.WriteString ":WAVEFORM:FORMAT WORD"
lngVSteps = 65536
intBytesPerData = 2
' Data in range 0 to 255.
'myScope.WriteString ":WAVEFORM:FORMAT BYTE"
'lngVSteps = 256
'intBytesPerData = 1
' GET_PREAMBLE - The preamble block contains all of the current
' WAVEFORM settings. It is returned in the form <preamble_block><NL>
' where <preamble_block> is:
' FORMAT : int16-0=BYTE, 1 = WORD, 4 = ASCII.
' TYPE : int16-0=NORMAL, 1 = PEAK DETECT, 2 = AVERAGE
' POINTS : int32 - number of data points transferred.
' COUNT : int32-1andisalways1.
' XINCREMENT : float64 - time difference between data points.
' XORIGIN : float64 - always the first data point in memory.
' XREFERENCE : int32 - specifies the data point associated with
' x-origin.
' YINCREMENT : float32 - voltage diff between data points.
' YORIGIN : float32 - value is the voltage at center screen.
' YREFERENCE : int32 - specifies the data point where y-origin
' occurs.
Dim Preamble()
Dim intFormat As Integer
Dim intType As Integer
Dim lngPoints As Long
Dim lngCount As Long
Dim dblXIncrement As Double
Dim dblXOrigin As Double
Dim lngXReference As Long
Dim sngYIncrement As Single
Dim sngYOrigin As Single
Dim lngYReference As Long
Dim strOutput As String
myScope.WriteString ":WAVEFORM:PREAMBLE?" ' Query for the preamble.
Preamble() = myScope.ReadList ' Read preamble information.
intFormat = Preamble(0)
intType = Preamble(1)
lngPoints = Preamble(2)
lngCount = Preamble(3)
dblXIncrement = Preamble(4)
dblXOrigin = Preamble(5)
lngXReference = Preamble(6)

#### Guide page 644

644 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
sngYIncrement = Preamble(7)
sngYOrigin = Preamble(8)
lngYReference = Preamble(9)
strOutput = ""
'strOutput = strOutput + "Format = " + CStr(intFormat) + vbCrLf
'strOutput = strOutput + "Type = " + CStr(intType) + vbCrLf
'strOutput = strOutput + "Points = " + CStr(lngPoints) + vbCrLf
'strOutput = strOutput + "Count = " + CStr(lngCount) + vbCrLf
'strOutput = strOutput + "X increment = " + _
' FormatNumber(dblXIncrement * 1000000) + " us" + vbCrLf
'strOutput = strOutput + "X origin="+_
' FormatNumber(dblXOrigin * 1000000) + " us" + vbCrLf
'strOutput = strOutput + "X reference = " + _
' CStr(lngXReference) + vbCrLf
'strOutput = strOutput + "Y increment = " + _
' FormatNumber(sngYIncrement * 1000) + " mV" + vbCrLf
'strOutput = strOutput + "Y origin="+_
' FormatNumber(sngYOrigin) + " V" + vbCrLf
'strOutput = strOutput + "Y reference = " + _
' CStr(lngYReference) + vbCrLf
strOutput = strOutput + "Volts/Div="+_
FormatNumber(lngVSteps * sngYIncrement / 8) + _
" V" + vbCrLf
strOutput = strOutput + "Offset = " + _
FormatNumber((lngVSteps/2-lngYReference) * _
sngYIncrement + sngYOrigin) + " V" + vbCrLf
strOutput = strOutput + "Sec/Div = " + _
FormatNumber(lngPoints * dblXIncrement / 10 * _
1000000) + " us" + vbCrLf
strOutput = strOutput + "Delay = " + _
FormatNumber(((lngPoints/2-lngXReference) * _
dblXIncrement + dblXOrigin) * 1000000) + " us" + vbCrLf
' QUERY_WAVE_DATA - Outputs waveform data that is stored in a buffer.
' Query the oscilloscope for the waveform data.
myScope.WriteString ":WAV:DATA?"
' READ_WAVE_DATA - The wave data consists of two parts: the header,
' and the actual waveform data followed by a new line (NL) character.
' The query data has the following format:
'
' <header><waveform_data><NL>
'
' Where:
' <header> = #800001000 (This is an example header)
' The "#8" may be stripped off of the header and the remaining
' numbers are the size, in bytes, of the waveform data block. The
' size can vary depending on the number of points acquired for the
' waveform. You can then read that number of bytes from the
' oscilloscope and the terminating NL character.
'
Dim lngI As Long
Dim lngDataValue As Long
' Unsigned integer bytes.
varQueryResult = myScope.ReadIEEEBlock(BinaryType_UI1)

#### Guide page 645

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 645
 
For lngI = 0 To UBound(varQueryResult) _
Step (UBound(varQueryResult) / 20) ' 20 points.
If intBytesPerData = 2 Then
lngDataValue = varQueryResult(lngI) * 256 _
+ varQueryResult(lngI + 1) ' 16-bit value.
Else
lngDataValue = varQueryResult(lngI) ' 8-bit value.
End If
strOutput = strOutput + "Data point " + _
CStr(lngI / intBytesPerData) + ", " + _
FormatNumber((lngDataValue - lngYReference) _
* sngYIncrement + sngYOrigin) + " V,"+_
FormatNumber(((lngI / intBytesPerData - lngXReference) _
* sngXIncrement + dblXOrigin) * 1000000) + " us" + vbCrLf
Next lngI
MsgBox "Waveform data:" + vbCrLf + strOutput
See complete example programs at: Chapter 36, ?rogramming Examples,??
starting on page 795


<a id="waveform-source-subsource"></a>
### `:WAVeform:SOURce:SUBSource`

Guide page: 646.

#### Guide page 646

646 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:SOURce:SUBSource
 (see page 786)
Command Syntax :WAVeform:SOURce:SUBSource <subsource>
<subsource> ::= {{SUB0 | RX | MOSI} | {SUB1 | TX | MISO}}
If the :WAVeform:SOURce is SBUS<n> (serial decode), more than one data set 
may be available, and this command lets you choose from the available data sets.
When using UART serial decode, this option lets you get "TX" data. (TX is an alias 
for SUB1.) The default, SUB0, specifies "RX" data. (RX is an alias for SUB0.)
When using SPI serial decode, this option lets you get "MISO" data. (MISO is an 
alias for SUB1.) The default, SUB0, specifies "MOSI" data. (MOSI is an alias for 
SUB0.)
If the :WAVeform:SOURce is not SBUS, or the :SBUS<n>:MODE is not UART or 
SPI, the only valid subsource is SUB0.
Query Syntax :WAVeform:SOURce:SUBSource?
The :WAVeform:SOURce:SUBSource? query returns the current waveform 
subsource setting.
Return Format <subsource><NL>
<subsource> ::= {SUB0 | SUB1}
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:SOURce" on page 642


<a id="waveform-type"></a>
### `:WAVeform:TYPE`

Guide page: 647.

#### Guide page 647

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 647
 
:WAVeform:TYPE
 (see page 786)
Query Syntax :WAVeform:TYPE?
The :WAVeform:TYPE? query returns the acquisition mode associated with the 
currently selected waveform. The acquisition mode is set by the :ACQuire:TYPE 
command.
Return Format <mode><NL>
<mode> ::= {NORM | PEAK | AVER | HRES}
See Also ??"Introduction to :WAVeform Commands" on page 623
??":ACQuire:TYPE" on page 189
??":WAVeform:DATA" on page 630
??":WAVeform:PREamble" on page 637
??":WAVeform:SOURce" on page 642
NOTE If the :WAVeform:SOURce is POD1 or POD2, the type is always NORM.


<a id="waveform-unsigned"></a>
### `:WAVeform:UNSigned`

Guide page: 648.

#### Guide page 648

648 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:UNSigned
 (see page 786)
Command Syntax :WAVeform:UNSigned <unsigned>
<unsigned> ::= {{0 | OFF} | {1 | ON}}
The :WAVeform:UNSigned command turns unsigned mode on or off for the 
currently selected waveform. Use the WAVeform:UNSigned command to control 
whether data values are sent as unsigned or signed integers. This command can 
be used to match the instrument's internal data type to the data type used by the 
programming language. This command has no effect if the data format is ASCii.
If :WAVeform:SOURce is set to POD1, POD2, BUS1, or BUS2, 
WAVeform:UNSigned must be set to ON.
Query Syntax :WAVeform:UNSigned?
The :WAVeform:UNSigned? query returns the status of unsigned mode for the 
currently selected waveform.
Return Format <unsigned><NL>
<unsigned> ::= {0 | 1}
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:SOURce" on page 642


<a id="waveform-view"></a>
### `:WAVeform:VIEW`

Guide page: 649.

#### Guide page 649

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 649
 
:WAVeform:VIEW
 (see page 786)
Command Syntax :WAVeform:VIEW <view>
<view> ::= {MAIN}
The :WAVeform:VIEW command sets the view setting associated with the currently 
selected waveform. Currently, the only legal value for the view setting is MAIN.
Query Syntax :WAVeform:VIEW?
The :WAVeform:VIEW? query returns the view setting associated with the currently 
selected waveform.
Return Format <view><NL>
<view> ::= {MAIN}
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:POINts" on page 633


<a id="waveform-xincrement"></a>
### `:WAVeform:XINCrement`

Guide page: 650.

#### Guide page 650

650 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:XINCrement
 (see page 786)
Query Syntax :WAVeform:XINCrement?
The :WAVeform:XINCrement? query returns the x-increment value for the currently 
specified source. This value is the time difference between consecutive data points 
in seconds.
Return Format <value><NL>
<value> ::= x-increment in the current preamble in 64-bit
floating point NR3 format
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:PREamble" on page 637
Example Code ??"Example Code" on page 638


<a id="waveform-xorigin"></a>
### `:WAVeform:XORigin`

Guide page: 651.

#### Guide page 651

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 651
 
:WAVeform:XORigin
 (see page 786)
Query Syntax :WAVeform:XORigin?
The :WAVeform:XORigin? query returns the x-origin value for the currently 
specified source. XORigin is the X-axis value of the data point specified by the 
:WAVeform:XREFerence value. In this product, that is always the X-axis value of 
the first data point (XREFerence = 0).
Return Format <value><NL>
<value> ::= x-origin value in the current preamble in 64-bit
floating point NR3 format
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:PREamble" on page 637
??":WAVeform:XREFerence" on page 652
Example Code ??"Example Code" on page 638


<a id="waveform-xreference"></a>
### `:WAVeform:XREFerence`

Guide page: 652.

#### Guide page 652

652 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:XREFerence
 (see page 786)
Query Syntax :WAVeform:XREFerence?
The :WAVeform:XREFerence? query returns the x-reference value for the currently 
specified source. This value specifies the index of the data point associated with 
the x-origin data value. In this product, the x-reference point is the first point 
displayed and XREFerence is always 0.
Return Format <value><NL>
<value> ::= x-reference value=0in32-bit NR1 format
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:PREamble" on page 637
??":WAVeform:XORigin" on page 651
Example Code ??"Example Code" on page 638


<a id="waveform-yincrement"></a>
### `:WAVeform:YINCrement`

Guide page: 653.

#### Guide page 653

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 653
 
:WAVeform:YINCrement
 (see page 786)
Query Syntax :WAVeform:YINCrement?
The :WAVeform:YINCrement? query returns the y-increment value in volts for the 
currently specified source. This value is the voltage difference between 
consecutive data values.
Return Format <value><NL>
<value> ::= y-increment value in the current preamble in 32-bit
floating point NR3 format
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:PREamble" on page 637
Example Code ??"Example Code" on page 638


<a id="waveform-yorigin"></a>
### `:WAVeform:YORigin`

Guide page: 654.

#### Guide page 654

654 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands
 
:WAVeform:YORigin
 (see page 786)
Query Syntax :WAVeform:YORigin?
The :WAVeform:YORigin? query returns the y-origin value for the currently 
specified source. This value is the Y-axis value of the data value specified by the 
:WAVeform:YREFerence value. For this product, this is the Y-axis value of the 
center of the screen.
Return Format <value><NL>
<value> ::= y-origin in the current preamble in 32-bit
floating point NR3 format
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:PREamble" on page 637
??":WAVeform:YREFerence" on page 655
Example Code ??"Example Code" on page 638


<a id="waveform-yreference"></a>
### `:WAVeform:YREFerence`

Guide page: 655.

#### Guide page 655

:WAVeform Commands 28
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 655
 
:WAVeform:YREFerence
 (see page 786)
Query Syntax :WAVeform:YREFerence?
The :WAVeform:YREFerence? query returns the y-reference value for the currently 
specified source. This value specifies the data point value where the y-origin 
occurs. In this product, this is the data point value of the center of the screen. It is 
undefined if the format is ASCii.
Return Format <value><NL>
<value> ::= y-reference value in the current preamble in 32-bit
NR1 format
See Also ??"Introduction to :WAVeform Commands" on page 623
??":WAVeform:PREamble" on page 637
??":WAVeform:YORigin" on page 654
Example Code ??"Example Code" on page 638

#### Guide page 656

656 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
28 :WAVeform Commands

#### Guide page 657

657
 
Keysight InfiniiVision 1000 X-Series Oscilloscopes 
Programmer's Guide
29 :WGEN Commands
On G-suffix oscilloscope models, a waveform generator is built into the 
oscilloscope. You can use the waveform generator to output sine, square, ramp, 
pulse, DC, and noise waveforms. The :WGEN commands are used to select the 
waveform function and parameters. See "Introduction to :WGEN Commands" on 
page 659.
Table 86 :WGEN Commands Summary
Command Query Options and Query Returns
:WGEN:FREQuency 
<frequency> (see 
page 660)
:WGEN:FREQuency? (see 
page 660)
<frequency> ::= frequency in Hz 
in NR3 format
:WGEN:FUNCtion 
<signal> (see 
page 661)
:WGEN:FUNCtion? (see 
page 662)
<signal> ::= {SINusoid | SQUare | 
RAMP | PULSe | NOISe | DC}
:WGEN:FUNCtion:PULSe:
WIDTh <width> (see 
page 664)
:WGEN:FUNCtion:PULSe:
WIDTh? (see page 664)
<width> ::= pulse width in 
seconds in NR3 format
:WGEN:FUNCtion:RAMP:S
YMMetry <percent> 
(see page 665)
:WGEN:FUNCtion:RAMP:S
YMMetry? (see 
page 665)
<percent> ::= symmetry 
percentage from 0% to 100% in NR1 
format
:WGEN:FUNCtion:SQUare
:DCYCle <percent> 
(see page 666)
:WGEN:FUNCtion:SQUare
:DCYCle? (see 
page 666)
<percent> ::= duty cycle 
percentage from 20% to 80% in NR1 
format
:WGEN:MODulation:AM:D
EPTh <percent> (see 
page 667)
:WGEN:MODulation:AM:D
EPTh? (see page 667)
<percent> ::= AM depth percentage 
from 0% to 100% in NR1 format
:WGEN:MODulation:AM:F
REQuency <frequency> 
(see page 668)
:WGEN:MODulation:AM:F
REQuency? (see 
page 668)
<frequency> ::= modulating 
waveform frequency in Hz in NR3 
format
:WGEN:MODulation:FM:D
EViation <frequency> 
(see page 669)
:WGEN:MODulation:FM:D
EViation? (see 
page 669)
<frequency> ::= frequency 
deviation in Hz in NR3 format

#### Guide page 658

658 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
:WGEN:MODulation:FM:F
REQuency <frequency> 
(see page 670)
:WGEN:MODulation:FM:F
REQuency? (see 
page 670)
<frequency> ::= modulating 
waveform frequency in Hz in NR3 
format
:WGEN:MODulation:FSKe
y:FREQuency <percent> 
(see page 671)
:WGEN:MODulation:FSKe
y:FREQuency? (see 
page 671)
<frequency> ::= hop frequency in 
Hz in NR3 format
:WGEN:MODulation:FSKe
y:RATE <rate> (see 
page 672)
:WGEN:MODulation:FSKe
y:RATE? (see page 672)
<rate> ::= FSK modulation rate in 
Hz in NR3 format
:WGEN:MODulation:FUNC
tion <shape> (see 
page 673)
:WGEN:MODulation:FUNC
tion? (see page 673)
<shape> ::= {SINusoid | SQUare| 
RAMP}
:WGEN:MODulation:FUNC
tion:RAMP:SYMMetry 
<percent> (see 
page 674)
:WGEN:MODulation:FUNC
tion:RAMP:SYMMetry? 
(see page 674)
<percent> ::= symmetry 
percentage from 0% to 100% in NR1 
format
:WGEN:MODulation:NOIS
e <percent> (see 
page 675)
:WGEN:MODulation:NOIS
e? (see page 675)
<percent> ::= 0 to 100
:WGEN:MODulation:STAT
e {{0 | OFF} | {1 | 
ON}} (see page 676)
:WGEN:MODulation:STAT
e? (see page 676)
{0 | 1}
:WGEN:MODulation:TYPE 
<type> (see page 677)
:WGEN:MODulation:TYPE
? (see page 677)
<type> ::= {AM | FM | FSK}
:WGEN:OUTPut {{0 | 
OFF} | {1 | ON}} (see 
page 679)
:WGEN:OUTPut? (see 
page 679)
{0 | 1}
:WGEN:OUTPut:LOAD 
<impedance> (see 
page 680)
:WGEN:OUTPut:LOAD? 
(see page 680)
<impedance> ::= {ONEMeg | FIFTy}
:WGEN:OUTPut:POLarity 
<polarity> (see 
page 681)
:WGEN:OUTPut:POLarity
? (see page 681)
<polarity> ::= {NORMal | 
INVerted}
:WGEN:PERiod <period> 
(see page 682)
:WGEN:PERiod? (see 
page 682)
<period> ::= period in seconds in 
NR3 format
:WGEN:RST (see 
page 683)
n/a n/a
:WGEN:VOLTage 
<amplitude> (see 
page 684)
:WGEN:VOLTage? (see 
page 684)
<amplitude> ::= amplitude in 
volts in NR3 format
Table 86 :WGEN Commands Summary (continued)
Command Query Options and Query Returns

#### Guide page 659

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 659
 
Introduction to
:WGEN Commands
The :WGEN subsystem provides commands to select the waveform generator 
function and parameters.
Reporting the Setup
Use :WGEN? to query setup information for the WGEN subsystem.
Return Format
The following is a sample response from the :WGEN? query. In this case, the query 
was issued following the *RST command.
:WGEN:FUNC SIN;OUTP 0;FREQ +1.0000E+03;VOLT +500.0E-03;VOLT:OFFS
+0.0E+00;:WGEN:OUTP:LOAD ONEM
:WGEN:VOLTage:HIGH 
<high> (see page 685)
:WGEN:VOLTage:HIGH? 
(see page 685)
<high> ::= high-level voltage in 
volts, in NR3 format
:WGEN:VOLTage:LOW 
<low> (see page 686)
:WGEN:VOLTage:LOW? 
(see page 686)
<low> ::= low-level voltage in 
volts, in NR3 format
:WGEN:VOLTage:OFFSet 
<offset> (see 
page 687)
:WGEN:VOLTage:OFFSet? 
(see page 687)
<offset> ::= offset in volts in 
NR3 format
Table 86 :WGEN Commands Summary (continued)
Command Query Options and Query Returns


<a id="wgen-frequency"></a>
### `:WGEN:FREQuency`

Guide page: 660.

#### Guide page 660

660 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
:WGEN:FREQuency
 (see page 786)
Command Syntax :WGEN:FREQuency <frequency>
<frequency> ::= frequency in Hz in NR3 format
For all waveforms except Noise and DC, the :WGEN:FREQuency command 
specifies the frequency of the waveform.
You can also specify the frequency indirectly using the :WGEN:PERiod command.
Query Syntax :WGEN:FREQuency?
The :WGEN:FREQuency? query returns the currently set waveform generator 
frequency.
Return Format <frequency><NL>
<frequency> ::= frequency in Hz in NR3 format
See Also ??"Introduction to :WGEN Commands" on page 659
??":WGEN:FUNCtion" on page 661
??":WGEN:PERiod" on page 682


<a id="wgen-function"></a>
### `:WGEN:FUNCtion`

Guide page: 661.

#### Guide page 661

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 661
 
:WGEN:FUNCtion
 (see page 786)
Command Syntax :WGEN:FUNCtion <signal>
<signal> ::= {SINusoid | SQUare | RAMP | PULSe | NOISe | DC}
The :WGEN:FUNCtion command selects the type of waveform:
Waveform 
Type
Characteristics
SINusoid Use these commands to set the sine signal parameters:
??":WGEN:FREQuency" on page 660
??":WGEN:PERiod" on page 682
??":WGEN:VOLTage" on page 684
??":WGEN:VOLTage:OFFSet" on page 687
??":WGEN:VOLTage:HIGH" on page 685
??":WGEN:VOLTage:LOW" on page 686
The frequency can be adjusted from 100 mHz to 20 MHz.
SQUare Use these commands to set the square wave signal parameters:
??":WGEN:FREQuency" on page 660
??":WGEN:PERiod" on page 682
??":WGEN:VOLTage" on page 684
??":WGEN:VOLTage:OFFSet" on page 687
??":WGEN:VOLTage:HIGH" on page 685
??":WGEN:VOLTage:LOW" on page 686
??":WGEN:FUNCtion:SQUare:DCYCle" on page 666
The frequency can be adjusted from 100 mHz to 10 MHz.
The duty cycle can be adjusted from 20% to 80%.

#### Guide page 662

662 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
For all waveform types, the output amplitude, into 50 峏, can be adjusted from 
10 mVpp to 2.5 Vpp (or from 20 mVpp to 5 Vpp into and open-circuit load).
Query Syntax :WGEN:FUNCtion?
The :WGEN:FUNCtion? query returns the currently selected signal type.
Return Format <signal><NL>
<signal> ::= {SIN | SQU | RAMP | PULS | NOIS | DC}
RAMP Use these commands to set the ramp signal parameters:
??":WGEN:FREQuency" on page 660
??":WGEN:PERiod" on page 682
??":WGEN:VOLTage" on page 684
??":WGEN:VOLTage:OFFSet" on page 687
??":WGEN:VOLTage:HIGH" on page 685
??":WGEN:VOLTage:LOW" on page 686
??":WGEN:FUNCtion:RAMP:SYMMetry" on page 665
The frequency can be adjusted from 100 mHz to 100 kHz.
Symmetry represents the amount of time per cycle that the ramp waveform is rising 
and can be adjusted from 0% to 100%.
PULSe Use these commands to set the pulse signal parameters:
??":WGEN:FREQuency" on page 660
??":WGEN:PERiod" on page 682
??":WGEN:VOLTage" on page 684
??":WGEN:VOLTage:OFFSet" on page 687
??":WGEN:VOLTage:HIGH" on page 685
??":WGEN:VOLTage:LOW" on page 686
??":WGEN:FUNCtion:PULSe:WIDTh" on page 664
The frequency can be adjusted from 100 mHz to 10 MHz.
The pulse width can be adjusted from 20 ns to the period minus 20 ns.
DC Use this command to set the DC level:
??":WGEN:VOLTage:OFFSet" on page 687
NOISe Use these commands to set the noise signal parameters:
??":WGEN:VOLTage" on page 684
??":WGEN:VOLTage:OFFSet" on page 687
??":WGEN:VOLTage:HIGH" on page 685
??":WGEN:VOLTage:LOW" on page 686
Waveform 
Type
Characteristics

#### Guide page 663

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 663
 
See Also ??"Introduction to :WGEN Commands" on page 659


<a id="wgen-function-pulse-width"></a>
### `:WGEN:FUNCtion:PULSe:WIDTh`

Guide page: 664.

#### Guide page 664

664 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
:WGEN:FUNCtion:PULSe:WIDTh
 (see page 786)
Command Syntax :WGEN:FUNCtion:PULSe:WIDTh <width>
<width> ::= pulse width in seconds in NR3 format
For Pulse waveforms, the :WGEN:FUNCtion:PULSe:WIDTh command specifies the 
width of the pulse.
The pulse width can be adjusted from 20 ns to the period minus 20 ns.
Query Syntax :WGEN:FUNCtion:PULSe:WIDTh?
The :WGEN:FUNCtion:PULSe:WIDTh? query returns the currently set pulse width.
Return Format <width><NL>
<width> ::= pulse width in seconds in NR3 format
See Also ??"Introduction to :WGEN Commands" on page 659
??":WGEN:FUNCtion" on page 661


<a id="wgen-function-ramp-symmetry"></a>
### `:WGEN:FUNCtion:RAMP:SYMMetry`

Guide page: 665.

#### Guide page 665

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 665
 
:WGEN:FUNCtion:RAMP:SYMMetry
 (see page 786)
Command Syntax :WGEN:FUNCtion:RAMP:SYMMetry <percent>
<percent> ::= symmetry percentage from 0% to 100% in NR1 format
For Ramp waveforms, the :WGEN:FUNCtion:RAMP:SYMMetry command specifies 
the symmetry of the waveform.
Symmetry represents the amount of time per cycle that the ramp waveform is 
rising.
Query Syntax :WGEN:FUNCtion:RAMP:SYMMetry?
The :WGEN:FUNCtion:RAMP:SYMMetry? query returns the currently set ramp 
symmetry.
Return Format <percent><NL>
<percent> ::= symmetry percentage from 0% to 100% in NR1 format
See Also ??"Introduction to :WGEN Commands" on page 659
??":WGEN:FUNCtion" on page 661


<a id="wgen-function-square-dcycle"></a>
### `:WGEN:FUNCtion:SQUare:DCYCle`

Guide page: 666.

#### Guide page 666

666 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
:WGEN:FUNCtion:SQUare:DCYCle
 (see page 786)
Command Syntax :WGEN:FUNCtion:SQUare:DCYCle <percent>
<percent> ::= duty cycle percentage from 20% to 80% in NR1 format
For Square waveforms, the :WGEN:FUNCtion:SQUare:DCYCle command specifies 
the square wave duty cycle.
Duty cycle is the percentage of the period that the waveform is high.
Query Syntax :WGEN:FUNCtion:SQUare:DCYCle?
The :WGEN:FUNCtion:SQUare:DCYCle? query returns the currently set square 
wave duty cycle.
Return Format <percent><NL>
<percent> ::= duty cycle percentage from 20% to 80% in NR1 format
See Also ??"Introduction to :WGEN Commands" on page 659
??":WGEN:FUNCtion" on page 661


<a id="wgen-modulation-am-depth"></a>
### `:WGEN:MODulation:AM:DEPTh`

Guide page: 667.

#### Guide page 667

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 667
 
:WGEN:MODulation:AM:DEPTh
 (see page 786)
Command Syntax :WGEN:MODulation:AM:DEPTh <percent>
<percent> ::= AM depth percentage from 0% to 100% in NR1 format
The :WGEN:MODulation:AM:DEPTh command specifies the amount of amplitude 
modulation.
AM Depth refers to the portion of the amplitude range that will be used by the 
modulation. For example, a depth setting of 80% causes the output amplitude to 
vary from 10% to 90% (90% ??10% = 80%) of the original amplitude as the 
modulating signal goes from its minimum to maximum amplitude.
Query Syntax :WGEN:MODulation:AM:DEPTh?
The :WGEN:MODulation:AM:DEPTh? query returns the AM depth percentage 
setting.
Return Format <percent><NL>
<percent> ::= AM depth percentage from 0% to 100% in NR1 format
See Also ??":WGEN:MODulation:AM:FREQuency" on page 668
??":WGEN:MODulation:FM:DEViation" on page 669
??":WGEN:MODulation:FM:FREQuency" on page 670
??":WGEN:MODulation:FSKey:FREQuency" on page 671
??":WGEN:MODulation:FSKey:RATE" on page 672
??":WGEN:MODulation:FUNCtion" on page 673
??":WGEN:MODulation:FUNCtion:RAMP:SYMMetry" on page 674
??":WGEN:MODulation:STATe" on page 676
??":WGEN:MODulation:TYPE" on page 677


<a id="wgen-modulation-am-frequency"></a>
### `:WGEN:MODulation:AM:FREQuency`

Guide page: 668.

#### Guide page 668

668 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
:WGEN:MODulation:AM:FREQuency
 (see page 786)
Command Syntax :WGEN:MODulation:AM:FREQuency <frequency>
<frequency> ::= modulating waveform frequency in Hz in NR3 format
The :WGEN:MODulation:AM:FREQuency command specifies the frequency of the 
modulating signal.
Query Syntax :WGEN:MODulation:AM:FREQuency?
The :WGEN:MODulation:AM:FREQuency? query returns the frequency of the 
modulating signal.
Return Format <frequency><NL>
<frequency> ::= modulating waveform frequency in Hz in NR3 format
See Also ??":WGEN:MODulation:AM:DEPTh" on page 667
??":WGEN:MODulation:FM:DEViation" on page 669
??":WGEN:MODulation:FM:FREQuency" on page 670
??":WGEN:MODulation:FSKey:FREQuency" on page 671
??":WGEN:MODulation:FSKey:RATE" on page 672
??":WGEN:MODulation:FUNCtion" on page 673
??":WGEN:MODulation:FUNCtion:RAMP:SYMMetry" on page 674
??":WGEN:MODulation:STATe" on page 676
??":WGEN:MODulation:TYPE" on page 677


<a id="wgen-modulation-fm-deviation"></a>
### `:WGEN:MODulation:FM:DEViation`

Guide page: 669.

#### Guide page 669

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 669
 
:WGEN:MODulation:FM:DEViation
 (see page 786)
Command Syntax :WGEN:MODulation:FM:DEViation <frequency>
<frequency> ::= frequency deviation in Hz in NR3 format
The :WGEN:MODulation:FM:DEViation command specifies the frequency deviation 
from the original carrier signal frequency.
When the modulating signal is at its maximum amplitude, the output frequency is 
the carrier signal frequency plus the deviation amount, and when the modulating 
signal is at its minimum amplitude, the output frequency is the carrier signal 
frequency minus the deviation amount.
The frequency deviation cannot be greater than the original carrier signal 
frequency.
Also, the sum of the original carrier signal frequency and the frequency deviation 
must be less than or equal to the maximum frequency for the selected waveform 
generator function plus 100 kHz.
Query Syntax :WGEN:MODulation:FM:DEViation?
The :WGEN:MODulation:FM:DEViation? query returns the frequency deviation 
setting.
Return Format <frequency><NL>
<frequency> ::= frequency deviation in Hz in NR3 format
See Also ??":WGEN:MODulation:AM:DEPTh" on page 667
??":WGEN:MODulation:AM:FREQuency" on page 668
??":WGEN:MODulation:FM:FREQuency" on page 670
??":WGEN:MODulation:FSKey:FREQuency" on page 671
??":WGEN:MODulation:FSKey:RATE" on page 672
??":WGEN:MODulation:FUNCtion" on page 673
??":WGEN:MODulation:FUNCtion:RAMP:SYMMetry" on page 674
??":WGEN:MODulation:STATe" on page 676
??":WGEN:MODulation:TYPE" on page 677


<a id="wgen-modulation-fm-frequency"></a>
### `:WGEN:MODulation:FM:FREQuency`

Guide page: 670.

#### Guide page 670

670 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
:WGEN:MODulation:FM:FREQuency
 (see page 786)
Command Syntax :WGEN:MODulation:FM:FREQuency <frequency>
<frequency> ::= modulating waveform frequency in Hz in NR3 format
The :WGEN:MODulation:FM:FREQuency command specifies the frequency of the 
modulating signal.
Query Syntax :WGEN:MODulation:FM:FREQuency?
The :WGEN:MODulation:FM:FREQuency? query returns the frequency of the 
modulating signal.
Return Format <frequency><NL>
<frequency> ::= modulating waveform frequency in Hz in NR3 format
See Also ??":WGEN:MODulation:AM:DEPTh" on page 667
??":WGEN:MODulation:AM:FREQuency" on page 668
??":WGEN:MODulation:FM:DEViation" on page 669
??":WGEN:MODulation:FSKey:FREQuency" on page 671
??":WGEN:MODulation:FSKey:RATE" on page 672
??":WGEN:MODulation:FUNCtion" on page 673
??":WGEN:MODulation:FUNCtion:RAMP:SYMMetry" on page 674
??":WGEN:MODulation:STATe" on page 676
??":WGEN:MODulation:TYPE" on page 677


<a id="wgen-modulation-fskey-frequency"></a>
### `:WGEN:MODulation:FSKey:FREQuency`

Guide page: 671.

#### Guide page 671

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 671
 
:WGEN:MODulation:FSKey:FREQuency
 (see page 786)
Command Syntax :WGEN:MODulation:FSKey:FREQuency <frequency>
<frequency> ::= hop frequency in Hz in NR3 format
The :WGEN:MODulation:FSKey:FREQuency command specifies the "hop 
frequency".
The output frequency "shifts" between the original carrier frequency and this "hop 
frequency".
Query Syntax :WGEN:MODulation:FSKey:FREQuency?
The :WGEN:MODulation:FSKey:FREQuency? query returns the "hop frequency" 
setting.
Return Format <frequency><NL>
<frequency> ::= hop frequency in Hz in NR3 format
See Also ??":WGEN:MODulation:AM:DEPTh" on page 667
??":WGEN:MODulation:AM:FREQuency" on page 668
??":WGEN:MODulation:FM:DEViation" on page 669
??":WGEN:MODulation:FM:FREQuency" on page 670
??":WGEN:MODulation:FSKey:RATE" on page 672
??":WGEN:MODulation:FUNCtion" on page 673
??":WGEN:MODulation:FUNCtion:RAMP:SYMMetry" on page 674
??":WGEN:MODulation:STATe" on page 676
??":WGEN:MODulation:TYPE" on page 677


<a id="wgen-modulation-fskey-rate"></a>
### `:WGEN:MODulation:FSKey:RATE`

Guide page: 672.

#### Guide page 672

672 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
:WGEN:MODulation:FSKey:RATE
 (see page 786)
Command Syntax :WGEN:MODulation:FSKey:RATE <rate>
<rate> ::= FSK modulation rate in Hz in NR3 format
The :WGEN:MODulation:FSKey:RATE command specifies the rate at which the 
output frequency "shifts".
The FSK rate specifies a digital square wave modulating signal.
Query Syntax :WGEN:MODulation:FSKey:RATE?
The :WGEN:MODulation:FSKey:RATE? query returns the FSK rate setting.
Return Format <rate><NL>
<rate> ::= FSK modulation rate in Hz in NR3 format
See Also ??":WGEN:MODulation:AM:DEPTh" on page 667
??":WGEN:MODulation:AM:FREQuency" on page 668
??":WGEN:MODulation:FM:DEViation" on page 669
??":WGEN:MODulation:FM:FREQuency" on page 670
??":WGEN:MODulation:FSKey:FREQuency" on page 671
??":WGEN:MODulation:FUNCtion" on page 673
??":WGEN:MODulation:FUNCtion:RAMP:SYMMetry" on page 674
??":WGEN:MODulation:STATe" on page 676
??":WGEN:MODulation:TYPE" on page 677


<a id="wgen-modulation-function"></a>
### `:WGEN:MODulation:FUNCtion`

Guide page: 673.

#### Guide page 673

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 673
 
:WGEN:MODulation:FUNCtion
 (see page 786)
Command Syntax :WGEN:MODulation:FUNCtion <shape>
<shape> ::= {SINusoid | SQUare| RAMP}
The :WGEN:MODulation:FUNCtion command specifies the shape of the 
modulating signal.
When the RAMP shape is selected, you can specify the amount of time per cycle 
that the ramp waveform is rising with the 
:WGEN:MODulation:FUNCtion:RAMP:SYMMetry command.
This command applies to AM and FM modulation. (The FSK modulation signal is a 
square wave shape.)
Query Syntax :WGEN:MODulation:FUNCtion?
The :WGEN:MODulation:FUNCtion? query returns the specified modulating signal 
shape.
Return Format <shape><NL>
<shape> ::= {SIN | SQU| RAMP}
See Also ??":WGEN:MODulation:AM:DEPTh" on page 667
??":WGEN:MODulation:AM:FREQuency" on page 668
??":WGEN:MODulation:FM:DEViation" on page 669
??":WGEN:MODulation:FM:FREQuency" on page 670
??":WGEN:MODulation:FSKey:FREQuency" on page 671
??":WGEN:MODulation:FSKey:RATE" on page 672
??":WGEN:MODulation:FUNCtion:RAMP:SYMMetry" on page 674
??":WGEN:MODulation:STATe" on page 676
??":WGEN:MODulation:TYPE" on page 677


<a id="wgen-modulation-function-ramp-symmetry"></a>
### `:WGEN:MODulation:FUNCtion:RAMP:SYMMetry`

Guide page: 674.

#### Guide page 674

674 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
:WGEN:MODulation:FUNCtion:RAMP:SYMMetry
 (see page 786)
Command Syntax :WGEN:MODulation:FUNCtion:RAMP:SYMMetry <percent>
<percent> ::= symmetry percentage from 0% to 100% in NR1 format
The :WGEN:MODulation:FUNCtion:RAMP:SYMMetry command specifies the 
amount of time per cycle that the ramp waveform is rising. The ramp modulating 
waveform shape is specified with the :WGEN:MODulation:FUNCtion command.
Query Syntax :WGEN:MODulation:FUNCtion:RAMP:SYMMetry?
The :WGEN:MODulation:FUNCtion:RAMP:SYMMetry? query returns ramp 
symmetry percentage setting.
Return Format <percent><NL>
<percent> ::= symmetry percentage from 0% to 100% in NR1 format
See Also ??":WGEN:MODulation:AM:DEPTh" on page 667
??":WGEN:MODulation:AM:FREQuency" on page 668
??":WGEN:MODulation:FM:DEViation" on page 669
??":WGEN:MODulation:FM:FREQuency" on page 670
??":WGEN:MODulation:FSKey:FREQuency" on page 671
??":WGEN:MODulation:FSKey:RATE" on page 672
??":WGEN:MODulation:FUNCtion" on page 673
??":WGEN:MODulation:STATe" on page 676
??":WGEN:MODulation:TYPE" on page 677


<a id="wgen-modulation-noise"></a>
### `:WGEN:MODulation:NOISe`

Guide page: 675.

#### Guide page 675

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 675
 
:WGEN:MODulation:NOISe
 (see page 786)
Command Syntax :WGEN:MODulation:NOISe <percent>
<percent> ::= 0 to 100
The :WGEN:MODulation:NOISe command adds noise to the currently selected 
signal. The sum of the amplitude between the original signal and injected noise is 
limited to the regular amplitude limit (for example, 5 Vpp in 1 MOhm), so the range 
for <percent> varies according to current amplitude.
Note that adding noise affects edge triggering on the waveform generator source 
as well as the waveform generator sync pulse output signal (which can be sent to 
TRIG OUT). This is because the trigger comparator is located after the noise 
source.
Query Syntax :WGEN:MODulation:NOISe?
The :WGEN:MODulation:NOISe query returns the percent of added noise.
Return Format <percent><NL>
<percent> ::= 0 to 100
See Also ??":WGEN:FUNCtion" on page 661


<a id="wgen-modulation-state"></a>
### `:WGEN:MODulation:STATe`

Guide page: 676.

#### Guide page 676

676 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
:WGEN:MODulation:STATe
 (see page 786)
Command Syntax :WGEN:MODulation:STATe <setting>
<setting> ::= {{OFF | 0} | {ON | 1}}
The :WGEN:MODulation:STATe command enables or disables modulated 
waveform generator output.
You can enable modulation for all waveform generator function types except 
pulse, DC, and noise.
Query Syntax :WGEN:MODulation:STATe?
The :WGEN:MODulation:STATe? query returns whether the modulated waveform 
generator output is enabled of disabled.
Return Format <setting><NL>
<setting> ::= {0 | 1}
See Also ??":WGEN:MODulation:AM:DEPTh" on page 667
??":WGEN:MODulation:AM:FREQuency" on page 668
??":WGEN:MODulation:FM:DEViation" on page 669
??":WGEN:MODulation:FM:FREQuency" on page 670
??":WGEN:MODulation:FSKey:FREQuency" on page 671
??":WGEN:MODulation:FSKey:RATE" on page 672
??":WGEN:MODulation:FUNCtion" on page 673
??":WGEN:MODulation:FUNCtion:RAMP:SYMMetry" on page 674
??":WGEN:MODulation:TYPE" on page 677


<a id="wgen-modulation-type"></a>
### `:WGEN:MODulation:TYPE`

Guide page: 677.

#### Guide page 677

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 677
 
:WGEN:MODulation:TYPE
 (see page 786)
Command Syntax :WGEN:MODulation:TYPE <type>
<type> ::= {AM | FM | FSK}
The :WGEN:MODulation:TYPE command selects the modulation type:
??AM (amplitude modulation) ??the amplitude of the original carrier signal is 
modified according to the amplitude of the modulating signal.
Use the :WGEN:MODulation:AM:FREQuency command to set the modulating 
signal frequency.
Use the :WGEN:MODulation:AM:DEPTh command to specify the amount of 
amplitude modulation.
??FM (frequency modulation) ??the frequency of the original carrier signal is 
modified according to the amplitude of the modulating signal.
Use the :WGEN:MODulation:FM:FREQuency command to set the modulating 
signal frequency.
Use the :WGEN:MODulation:FM:DEViation command to specify the frequency 
deviation from the original carrier signal frequency.
??FSK (frequency-shift keying modulation) ??the output frequency "shifts" 
between the original carrier frequency and a "hop frequency" at the specified 
FSK rate.
The FSK rate specifies a digital square wave modulating signal.
Use the :WGEN:MODulation:FSKey:FREQuency command to specify the "hop 
frequency".
Use the :WGEN:MODulation:FSKey:RATE command to specify the rate at which 
the output frequency "shifts".
Query Syntax :WGEN:MODulation:TYPE?
The :WGEN:MODulation:TYPE? query returns the selected modulation type.
Return Format <type><NL>
<type> ::= {AM | FM | FSK}
See Also ??":WGEN:MODulation:AM:DEPTh" on page 667
??":WGEN:MODulation:AM:FREQuency" on page 668
??":WGEN:MODulation:FM:DEViation" on page 669
??":WGEN:MODulation:FM:FREQuency" on page 670
??":WGEN:MODulation:FSKey:FREQuency" on page 671

#### Guide page 678

678 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
??":WGEN:MODulation:FSKey:RATE" on page 672
??":WGEN:MODulation:FUNCtion" on page 673
??":WGEN:MODulation:FUNCtion:RAMP:SYMMetry" on page 674
??":WGEN:MODulation:STATe" on page 676


<a id="wgen-output"></a>
### `:WGEN:OUTPut`

Guide page: 679.

#### Guide page 679

:WGEN Commands 29
Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide 679
 
:WGEN:OUTPut
 (see page 786)
Command Syntax :WGEN:OUTPut <on_off>
<on_off> ::= {{1 | ON} | {0 | OFF}
The :WGEN:OUTPut command specifies whether the waveform generator signal 
output is ON (1) or OFF (0).
Query Syntax :WGEN:OUTPut?
The :WGEN:OUTPut? query returns the current state of the waveform generator 
output setting.
Return Format <on_off><NL>
<on_off> ::= {1 | 0}
See Also ??"Introduction to :WGEN Commands" on page 659


<a id="wgen-output-load"></a>
### `:WGEN:OUTPut:LOAD`

Guide page: 680.

#### Guide page 680

680 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide
29 :WGEN Commands
 
:WGEN:OUTPut:LOAD
 (see page 786)
Command Syntax :WGEN:OUTPut:LOAD <impedance>
<impedance> ::= {ONEMeg | FIFTy}
The :WGEN:OUTPut:LOAD command selects the expected output load impedance.
The output impedance of the Gen Out BNC is fixed at 50 ohms. However, the 
output load selection lets the waveform generator display the correct amplitude 
and offset levels for the expected output load.
If the actual load impedance is different than the selected value, the displayed 
amplitude and offset levels will be incorrect.
Query Syntax :WGEN:OUTPut:LOAD?
The :WGEN:OUTPut:LOAD? query returns the current expected output load 
impedance.
Return Format <impedance><NL>
<impedance> ::= {ONEM | FIFT}
See Also ??"Introduction to :WGEN Commands" on page 659

