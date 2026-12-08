# DSOX1102G SCPI 功能導覽

> 按工作目的整理的命令導覽。頁碼是 Keysight InfiniiVision 1000 X-Series Oscilloscopes Programmer's Guide（9018-07554）的印刷頁碼。完整語法、參數和回傳格式請參閱 [DSOX1102G_SCPI_Commands.md](DSOX1102G_SCPI_Commands.md)。

## 閱讀方式

- 命令大小寫依手冊格式；大寫字母表示可用的短寫形式。
- `?` 表示查詢；方括號表示可省略語法，尖括號表示參數。
- 命令可用性依機型、韌體及選件而異；錯誤可用 `:SYSTem:ERRor?` 查詢。

## 常見工作流程

### 擷取波形資料

```text
:STOP
:WAVeform:SOURce CHANnel1
:WAVeform:FORMat BYTE
:WAVeform:PREamble?
:WAVeform:DATA?
```

波形資料可能以 IEEE definite-length binary block 回傳；須依前導資訊、格式、位元組順序和資料長度解碼。

### 讀取量測值

```text
:MEASure:SOURce CHANnel1
:MEASure:FREQuency? CHANnel1
:MEASure:VPP? CHANnel1
```

### 設定觸發並單次擷取

```text
:TRIGger:MODE EDGE
:TRIGger:EDGE:SOURce CHANnel1
:TRIGger:EDGE:SLOPe POSitive
:TRIGger:EDGE:LEVel 0.5
:SINGle
```

## 功能分類

命令附上手冊詳細說明頁碼。

### 通用命令與狀態管理

IEEE 488.2 指令：識別、重設、同步操作，以及事件狀態和服務要求。

- `*CLS` - p. 111
- `*ESE` - p. 112
- `*ESR` - p. 114
- `*IDN` - p. 116
- `*LRN` - p. 117
- `*OPC` - p. 118
- `*OPT` - p. 119
- `*RCL` - p. 120
- `*RST` - p. 121
- `*SAV` - p. 124
- `*SRE` - p. 125
- `*STB` - p. 127
- `*TRG` - p. 129
- `*TST` - p. 130
- `*WAI` - p. 131

### 快速操作與自動設定

自動設定、啟停擷取、單次擷取與數位化。

- `:AUToscale` - p. 137
- `:AUToscale:AMODE` - p. 139
- `:AUToscale:CHANnels` - p. 140
- `:AUToscale:FDEBug` - p. 141
- `:BLANk` - p. 142
- `:DIGitize` - p. 143
- `:PRINt` - p. 158
- `:RUN` - p. 159
- `:SERial` - p. 160
- `:SINGle` - p. 161
- `:STOP` - p. 163
- `:VIEW` - p. 165

### 擷取與記憶體分段

設定即時或分段擷取、平均/峰值/高解析模式與擷取點數。

- `:ACQuire:COMPlete` - p. 179
- `:ACQuire:COUNt` - p. 180
- `:ACQuire:MODE` - p. 181
- `:ACQuire:POINts` - p. 182
- `:ACQuire:SEGMented:ANALyze` - p. 183
- `:ACQuire:SEGMented:COUNt` - p. 184
- `:ACQuire:SEGMented:INDex` - p. 185
- `:ACQuire:SRATe` - p. 188
- `:ACQuire:TYPE` - p. 189

### 輸入通道與探棒

設定類比通道、探棒、外部輸入，以及 ABUS 匯流排顯示與標籤。

- `:ABUS:BIT<m>` - p. 169
- `:ABUS:BITS` - p. 170
- `:ABUS:CLEar` - p. 172
- `:ABUS:DISPlay` - p. 173
- `:ABUS:LABel` - p. 174
- `:ABUS:MASK` - p. 175
- `:CHANnel<n>:BANDwidth` - p. 204
- `:CHANnel<n>:BWLimit` - p. 205
- `:CHANnel<n>:COUPling` - p. 206
- `:CHANnel<n>:DISPlay` - p. 207
- `:CHANnel<n>:IMPedance` - p. 208
- `:CHANnel<n>:INVert` - p. 209
- `:CHANnel<n>:LABel` - p. 210
- `:CHANnel<n>:OFFSet` - p. 211
- `:CHANnel<n>:PROBe` - p. 212
- `:CHANnel<n>:PROBe:HEAD[:TYPE]` - p. 213
- `:CHANnel<n>:PROBe:ID` - p. 214
- `:CHANnel<n>:PROBe:SKEW` - p. 215
- `:CHANnel<n>:PROBe:STYPe` - p. 216
- `:CHANnel<n>:PROTection` - p. 217
- `:CHANnel<n>:RANGe` - p. 218
- `:CHANnel<n>:SCALe` - p. 219
- `:CHANnel<n>:UNITs` - p. 220
- `:CHANnel<n>:VERNier` - p. 221
- `:EXTernal:BWLimit` - p. 251
- `:EXTernal:DISPlay` - p. 252
- `:EXTernal:LABel` - p. 253
- `:EXTernal:LEVel` - p. 254
- `:EXTernal:POSition` - p. 255
- `:EXTernal:PROBe` - p. 256
- `:EXTernal:RANGe` - p. 257
- `:EXTernal:UNITs` - p. 258

### 水平時基與延遲

設定時間範圍、水平位置、參考點與延遲視窗。

- `:TIMebase:MODE` - p. 563
- `:TIMebase:POSition` - p. 564
- `:TIMebase:RANGe` - p. 565
- `:TIMebase:REFerence` - p. 566
- `:TIMebase:SCALe` - p. 567
- `:TIMebase:VERNier` - p. 568
- `:TIMebase:WINDow:POSition` - p. 569
- `:TIMebase:WINDow:RANGe` - p. 570
- `:TIMebase:WINDow:SCALe` - p. 571

### 觸發設定

設定觸發來源、模式、電平、斜率和不同觸發條件。

- `:TRIGger:FORCe` - p. 576
- `:TRIGger:HFReject` - p. 577
- `:TRIGger:HOLDoff` - p. 578
- `:TRIGger:LEVel:ASETup` - p. 579
- `:TRIGger:LEVel:HIGH` - p. 580
- `:TRIGger:LEVel:LOW` - p. 581
- `:TRIGger:MODE` - p. 582
- `:TRIGger:NREJect` - p. 583
- `:TRIGger:SWEep` - p. 584
- `:TRIGger[:EDGE] Commands` - p. 585
- `:TRIGger[:EDGE]:COUPling` - p. 586
- `:TRIGger[:EDGE]:LEVel` - p. 587
- `:TRIGger[:EDGE]:REJect` - p. 588
- `:TRIGger[:EDGE]:SLOPe` - p. 589
- `:TRIGger[:EDGE]:SOURce` - p. 590
- `:TRIGger:GLITch Commands` - p. 591
- `:TRIGger:GLITch:GREaterthan` - p. 592
- `:TRIGger:GLITch:LESSthan` - p. 593
- `:TRIGger:GLITch:LEVel` - p. 594
- `:TRIGger:GLITch:POLarity` - p. 595
- `:TRIGger:GLITch:QUALifier` - p. 596
- `:TRIGger:GLITch:RANGe` - p. 597
- `:TRIGger:GLITch:SOURce` - p. 598
- `:TRIGger:PATTern Commands` - p. 599
- `:TRIGger:PATTern` - p. 600
- `:TRIGger:PATTern:FORMat` - p. 602
- `:TRIGger:PATTern:QUALifier` - p. 603
- `:TRIGger:SHOLd Commands` - p. 604
- `:TRIGger:SHOLd:SLOPe` - p. 605
- `:TRIGger:SHOLd:SOURce:CLOCk` - p. 606
- `:TRIGger:SHOLd:SOURce:DATA` - p. 607
- `:TRIGger:SHOLd:TIME:HOLD` - p. 608
- `:TRIGger:SHOLd:TIME:SETup` - p. 609
- `:TRIGger:TRANsition Commands` - p. 610
- `:TRIGger:TRANsition:QUALifier` - p. 611
- `:TRIGger:TRANsition:SLOPe` - p. 612
- `:TRIGger:TRANsition:SOURce` - p. 613
- `:TRIGger:TRANsition:TIME` - p. 614
- `:TRIGger:TV Commands` - p. 615
- `:TRIGger:TV:LINE` - p. 616
- `:TRIGger:TV:MODE` - p. 617
- `:TRIGger:TV:POLarity` - p. 618
- `:TRIGger:TV:SOURce` - p. 619
- `:TRIGger:TV:STANdard` - p. 620

### 自動量測

設定量測來源並讀取電壓、時間、頻率、相位、延遲等結果。

- `:MEASure:ALL` - p. 349
- `:MEASure:BRATe` - p. 350
- `:MEASure:CLEar` - p. 351
- `:MEASure:COUNter` - p. 352
- `:MEASure:DEFine` - p. 353
- `:MEASure:DELay` - p. 356
- `:MEASure:DUTYcycle` - p. 358
- `:MEASure:FALLtime` - p. 359
- `:MEASure:FREQuency` - p. 360
- `:MEASure:NDUTy` - p. 361
- `:MEASure:NWIDth` - p. 362
- `:MEASure:OVERshoot` - p. 363
- `:MEASure:PERiod` - p. 365
- `:MEASure:PHASe` - p. 366
- `:MEASure:PREShoot` - p. 367
- `:MEASure:PWIDth` - p. 368
- `:MEASure:RESults` - p. 369
- `:MEASure:RISetime` - p. 370
- `:MEASure:SDEViation` - p. 371
- `:MEASure:SHOW` - p. 372
- `:MEASure:SOURce` - p. 373
- `:MEASure:TEDGe` - p. 375
- `:MEASure:TVALue` - p. 377
- `:MEASure:VAMPlitude` - p. 379
- `:MEASure:VAVerage` - p. 380
- `:MEASure:VBASe` - p. 381
- `:MEASure:VMAX` - p. 382
- `:MEASure:VMIN` - p. 383
- `:MEASure:VPP` - p. 384
- `:MEASure:VRMS` - p. 385
- `:MEASure:VTIMe` - p. 386
- `:MEASure:VTOP` - p. 387
- `:MEASure:WINDow` - p. 388
- `:MEASure:XMAX` - p. 389
- `:MEASure:XMIN` - p. 390

### 游標量測

設定游標模式、位置與來源，讀取差值和單位。

- `:MARKer:MODE` - p. 326
- `:MARKer:X1Position` - p. 327
- `:MARKer:X1Y1source` - p. 328
- `:MARKer:X2Position` - p. 329
- `:MARKer:X2Y2source` - p. 330
- `:MARKer:XDELta` - p. 331
- `:MARKer:XUNits` - p. 332
- `:MARKer:XUNits:USE` - p. 333
- `:MARKer:Y1Position` - p. 334
- `:MARKer:Y2Position` - p. 335
- `:MARKer:YDELta` - p. 336
- `:MARKer:YUNits` - p. 337
- `:MARKer:YUNits:USE` - p. 338

### 數學、FFT 與頻率響應分析

設定數學運算、FFT 與頻率響應分析。

- `:FFT:CENTer` - p. 261
- `:FFT:DISPlay` - p. 262
- `:FFT:OFFSet` - p. 263
- `:FFT:RANGe` - p. 264
- `:FFT:REFerence` - p. 265
- `:FFT:SCALe` - p. 266
- `:FFT:SOURce1` - p. 267
- `:FFT:SPAN` - p. 268
- `:FFT:VTYPe` - p. 269
- `:FFT:WINDow` - p. 270
- `:FRANalysis:DATA` - p. 275
- `:FRANalysis:ENABle` - p. 276
- `:FRANalysis:FREQuency:MODE` - p. 277
- `:FRANalysis:FREQuency:SINGle` - p. 278
- `:FRANalysis:FREQuency:STARt` - p. 279
- `:FRANalysis:FREQuency:STOP` - p. 280
- `:FRANalysis:RUN` - p. 281
- `:FRANalysis:SOURce:INPut` - p. 282
- `:FRANalysis:SOURce:OUTPut` - p. 283
- `:FRANalysis:SWEep:POINts` - p. 284
- `:FRANalysis:TRACe` - p. 285
- `:FRANalysis:WGEN:LOAD` - p. 286
- `:FRANalysis:WGEN:VOLTage` - p. 287
- `:FUNCtion:DISPlay` - p. 292
- `:FUNCtion[:FFT]:CENTer` - p. 293
- `:FUNCtion[:FFT]:PHASe:REFerence` - p. 294
- `:FUNCtion[:FFT]:SPAN` - p. 295
- `:FUNCtion[:FFT]:VTYPe` - p. 296
- `:FUNCtion[:FFT]:WINDow` - p. 297
- `:FUNCtion:FREQuency:LOWPass` - p. 298
- `:FUNCtion:GOFT:OPERation` - p. 299
- `:FUNCtion:GOFT:SOURce1` - p. 300
- `:FUNCtion:GOFT:SOURce2` - p. 301
- `:FUNCtion:OFFSet` - p. 302
- `:FUNCtion:OPERation` - p. 303
- `:FUNCtion:RANGe` - p. 305
- `:FUNCtion:REFerence` - p. 306
- `:FUNCtion:SCALe` - p. 307
- `:FUNCtion:SOURce1` - p. 308
- `:FUNCtion:SOURce2` - p. 309

### 序列匯流排解碼與觸發

設定 CAN、I2C、LIN、SPI、UART 解碼參數及觸發條件。

- `:SBUS<n>:DISPlay` - p. 456
- `:SBUS<n>:MODE` - p. 457
- `:SBUS<n>:CAN Commands` - p. 458
- `:SBUS<n>:CAN:COUNt:ERRor` - p. 460
- `:SBUS<n>:CAN:COUNt:OVERload` - p. 461
- `:SBUS<n>:CAN:COUNt:RESet` - p. 462
- `:SBUS<n>:CAN:COUNt:TOTal` - p. 463
- `:SBUS<n>:CAN:COUNt:UTILization` - p. 464
- `:SBUS<n>:CAN:SAMPlepoint` - p. 465
- `:SBUS<n>:CAN:SIGNal:BAUDrate` - p. 466
- `:SBUS<n>:CAN:SIGNal:DEFinition` - p. 467
- `:SBUS<n>:CAN:SOURce` - p. 468
- `:SBUS<n>:CAN:TRIGger` - p. 469
- `:SBUS<n>:CAN:TRIGger:PATTern:DATA` - p. 471
- `:SBUS<n>:CAN:TRIGger:PATTern:DATA:LENGth` - p. 472
- `:SBUS<n>:CAN:TRIGger:PATTern:ID` - p. 473
- `:SBUS<n>:CAN:TRIGger:PATTern:ID:MODE` - p. 474
- `:SBUS<n>:IIC Commands` - p. 475
- `:SBUS<n>:IIC:ASIZe` - p. 476
- `:SBUS<n>:IIC[:SOURce]:CLOCk` - p. 477
- `:SBUS<n>:IIC[:SOURce]:DATA` - p. 478
- `:SBUS<n>:IIC:TRIGger:PATTern:ADDRess` - p. 479
- `:SBUS<n>:IIC:TRIGger:PATTern:DATA` - p. 480
- `:SBUS<n>:IIC:TRIGger:PATTern:DATa2` - p. 481
- `:SBUS<n>:IIC:TRIGger:QUALifier` - p. 482
- `:SBUS<n>:IIC:TRIGger[:TYPE]` - p. 483
- `:SBUS<n>:LIN Commands` - p. 485
- `:SBUS<n>:LIN:PARity` - p. 487
- `:SBUS<n>:LIN:SAMPlepoint` - p. 488
- `:SBUS<n>:LIN:SIGNal:BAUDrate` - p. 489
- `:SBUS<n>:LIN:SOURce` - p. 490
- `:SBUS<n>:LIN:STANdard` - p. 491
- `:SBUS<n>:LIN:SYNCbreak` - p. 492
- `:SBUS<n>:LIN:TRIGger` - p. 493
- `:SBUS<n>:LIN:TRIGger:ID` - p. 494
- `:SBUS<n>:LIN:TRIGger:PATTern:DATA` - p. 495
- `:SBUS<n>:LIN:TRIGger:PATTern:DATA:LENGth` - p. 497
- `:SBUS<n>:LIN:TRIGger:PATTern:FORMat` - p. 498
- `:SBUS<n>:SPI Commands` - p. 499
- `:SBUS<n>:SPI:BITorder` - p. 501
- `:SBUS<n>:SPI:CLOCk:SLOPe` - p. 502
- `:SBUS<n>:SPI:CLOCk:TIMeout` - p. 503
- `:SBUS<n>:SPI:FRAMing` - p. 504
- `:SBUS<n>:SPI:SOURce:CLOCk` - p. 505
- `:SBUS<n>:SPI:SOURce:FRAMe` - p. 506
- `:SBUS<n>:SPI:SOURce:MISO` - p. 507
- `:SBUS<n>:SPI:SOURce:MOSI` - p. 508
- `:SBUS<n>:SPI:TRIGger:PATTern:MISO:DATA` - p. 509
- `:SBUS<n>:SPI:TRIGger:PATTern:MISO:WIDTh` - p. 510
- `:SBUS<n>:SPI:TRIGger:PATTern:MOSI:DATA` - p. 511
- `:SBUS<n>:SPI:TRIGger:PATTern:MOSI:WIDTh` - p. 512
- `:SBUS<n>:SPI:TRIGger:TYPE` - p. 513
- `:SBUS<n>:SPI:WIDTh` - p. 514
- `:SBUS<n>:UART Commands` - p. 515
- `:SBUS<n>:UART:BASE` - p. 517
- `:SBUS<n>:UART:BAUDrate` - p. 518
- `:SBUS<n>:UART:BITorder` - p. 519
- `:SBUS<n>:UART:COUNt:ERRor` - p. 520
- `:SBUS<n>:UART:COUNt:RESet` - p. 521
- `:SBUS<n>:UART:COUNt:RXFRames` - p. 522
- `:SBUS<n>:UART:COUNt:TXFRames` - p. 523
- `:SBUS<n>:UART:FRAMing` - p. 524
- `:SBUS<n>:UART:PARity` - p. 525
- `:SBUS<n>:UART:POLarity` - p. 526
- `:SBUS<n>:UART:SOURce:RX` - p. 527
- `:SBUS<n>:UART:SOURce:TX` - p. 528
- `:SBUS<n>:UART:TRIGger:BASE` - p. 529
- `:SBUS<n>:UART:TRIGger:BURSt` - p. 530
- `:SBUS<n>:UART:TRIGger:DATA` - p. 531
- `:SBUS<n>:UART:TRIGger:IDLE` - p. 532
- `:SBUS<n>:UART:TRIGger:QUALifier` - p. 533
- `:SBUS<n>:UART:TRIGger:TYPE` - p. 534
- `:SBUS<n>:UART:WIDTh` - p. 535

### 遮罩測試

設定測試來源、遮罩、計數及違規處理。

- `:MTESt:ALL` - p. 396
- `:MTESt:AMASk:CREate` - p. 397
- `:MTESt:AMASk:SOURce` - p. 398
- `:MTESt:AMASk:UNITs` - p. 399
- `:MTESt:AMASk:XDELta` - p. 400
- `:MTESt:AMASk:YDELta` - p. 401
- `:MTESt:COUNt:FWAVeforms` - p. 402
- `:MTESt:COUNt:RESet` - p. 403
- `:MTESt:COUNt:TIME` - p. 404
- `:MTESt:COUNt:WAVeforms` - p. 405
- `:MTESt:DATA` - p. 406
- `:MTESt:DELete` - p. 407
- `:MTESt:ENABle` - p. 408
- `:MTESt:LOCK` - p. 409
- `:MTESt:RMODe` - p. 410
- `:MTESt:RMODe:FACTion:MEASure` - p. 411
- `:MTESt:RMODe:FACTion:PRINt` - p. 412
- `:MTESt:RMODe:FACTion:SAVE` - p. 413
- `:MTESt:RMODe:FACTion:STOP` - p. 414
- `:MTESt:RMODe:SIGMa` - p. 415
- `:MTESt:RMODe:TIME` - p. 416
- `:MTESt:RMODe:WAVeforms` - p. 417
- `:MTESt:SCALe:BIND` - p. 418
- `:MTESt:SCALe:X1` - p. 419
- `:MTESt:SCALe:XDELta` - p. 420
- `:MTESt:SCALe:Y1` - p. 421
- `:MTESt:SCALe:Y2` - p. 422
- `:MTESt:SOURce` - p. 423
- `:MTESt:TITLe` - p. 424

### 波形讀取、儲存與回復

選擇波形來源與格式，讀取前導資訊/資料，管理波形檔案和記憶體。

- `:RECall:WMEMory<r>[:STARt]` - p. 431
- `:SAVE:WAVeform[:STARt]` - p. 446
- `:SAVE:WAVeform:FORMat` - p. 447
- `:SAVE:WAVeform:LENGth` - p. 448
- `:SAVE:WAVeform:LENGth:MAX` - p. 449
- `:SAVE:WAVeform:SEGMented` - p. 450
- `:SAVE:WMEMory:SOURce` - p. 451
- `:SAVE:WMEMory[:STARt]` - p. 452
- `:WAVeform:BYTeorder` - p. 628
- `:WAVeform:COUNt` - p. 629
- `:WAVeform:DATA` - p. 630
- `:WAVeform:FORMat` - p. 632
- `:WAVeform:POINts` - p. 633
- `:WAVeform:POINts:MODE` - p. 635
- `:WAVeform:PREamble` - p. 637
- `:WAVeform:SEGMented:COUNt` - p. 640
- `:WAVeform:SEGMented:TTAG` - p. 641
- `:WAVeform:SOURce` - p. 642
- `:WAVeform:SOURce:SUBSource` - p. 646
- `:WAVeform:TYPE` - p. 647
- `:WAVeform:UNSigned` - p. 648
- `:WAVeform:VIEW` - p. 649
- `:WAVeform:XINCrement` - p. 650
- `:WAVeform:XORigin` - p. 651
- `:WAVeform:XREFerence` - p. 652
- `:WAVeform:YINCrement` - p. 653
- `:WAVeform:YORigin` - p. 654
- `:WAVeform:YREFerence` - p. 655

### 畫面與顯示

控制波形顯示、持續性、標籤、註記、顏色與強度。

- `:DEMO:FUNCtion` - p. 224
- `:DEMO:OUTPut` - p. 226
- `:DISPlay:ANNotation` - p. 229
- `:DISPlay:ANNotation:BACKground` - p. 230
- `:DISPlay:ANNotation:COLor` - p. 231
- `:DISPlay:ANNotation:TEXT` - p. 232
- `:DISPlay:CLEar` - p. 233
- `:DISPlay:DATA` - p. 234
- `:DISPlay:INTensity:WAVeform` - p. 235
- `:DISPlay:LABel` - p. 236
- `:DISPlay:LABList` - p. 237
- `:DISPlay:MENU:TIMeout` - p. 238
- `:DISPlay:PERSistence` - p. 239
- `:DISPlay:VECTors` - p. 240

### 畫面輸出與檔案管理

設定截圖/硬拷貝格式、色盤、版面和印表機輸出。

- `:HARDcopy:AREA` - p. 313
- `:HARDcopy:APRinter` - p. 314
- `:HARDcopy:FACTors` - p. 315
- `:HARDcopy:FFEed` - p. 316
- `:HARDcopy:INKSaver` - p. 317
- `:HARDcopy:LAYout` - p. 318
- `:HARDcopy:PALette` - p. 319
- `:HARDcopy:PRINter:LIST` - p. 320
- `:HARDcopy:STARt` - p. 321
- `:SAVE:IMAGe[:STARt]` - p. 437
- `:SAVE:IMAGe:FACTors` - p. 438
- `:SAVE:IMAGe:FORMat` - p. 439
- `:SAVE:IMAGe:INKSaver` - p. 440
- `:SAVE:IMAGe:PALette` - p. 441
- `:SAVE:MASK[:STARt]` - p. 442
- `:SAVE:MULTi[:STARt]` - p. 443

### 設定、檔案與記憶體管理

儲存或回復設定、遮罩和波形記憶體，管理檔名與目錄。

- `:RECall:FILename` - p. 427
- `:RECall:MASK[:STARt]` - p. 428
- `:RECall:PWD` - p. 429
- `:RECall:SETup[:STARt]` - p. 430
- `:SAVE:FILename` - p. 436
- `:SAVE:PWD` - p. 444
- `:SAVE:SETup[:STARt]` - p. 445

### 內建波形產生器

設定輸出波形、頻率、調變與負載。

- `:WGEN:FREQuency` - p. 660
- `:WGEN:FUNCtion` - p. 661
- `:WGEN:FUNCtion:PULSe:WIDTh` - p. 664
- `:WGEN:FUNCtion:RAMP:SYMMetry` - p. 665
- `:WGEN:FUNCtion:SQUare:DCYCle` - p. 666
- `:WGEN:MODulation:AM:DEPTh` - p. 667
- `:WGEN:MODulation:AM:FREQuency` - p. 668
- `:WGEN:MODulation:FM:DEViation` - p. 669
- `:WGEN:MODulation:FM:FREQuency` - p. 670
- `:WGEN:MODulation:FSKey:FREQuency` - p. 671
- `:WGEN:MODulation:FSKey:RATE` - p. 672
- `:WGEN:MODulation:FUNCtion` - p. 673
- `:WGEN:MODulation:FUNCtion:RAMP:SYMMetry` - p. 674
- `:WGEN:MODulation:NOISe` - p. 675
- `:WGEN:MODulation:STATe` - p. 676
- `:WGEN:MODulation:TYPE` - p. 677
- `:WGEN:OUTPut` - p. 679
- `:WGEN:OUTPut:LOAD` - p. 680

### 數位電壓表

控制 DVM 啟用、來源、量程與模式。

- `:DVM:ARANge` - p. 242
- `:DVM:CURRent` - p. 243
- `:DVM:ENABle` - p. 244
- `:DVM:FREQuency` - p. 245
- `:DVM:MODE` - p. 246
- `:DVM:SOURce` - p. 247

### 校正

查詢校正狀態或控制校正程序。

- `:CALibrate:DATE` - p. 193
- `:CALibrate:LABel` - p. 194
- `:CALibrate:OUTPut` - p. 195
- `:CALibrate:PROTected` - p. 196
- `:CALibrate:STARt` - p. 197
- `:CALibrate:STATus` - p. 198
- `:CALibrate:TEMPerature` - p. 199
- `:CALibrate:TIME` - p. 200

### 系統、事件與狀態暫存器

讀取錯誤佇列/狀態暫存器，設定系統日期時間、鎖定和事件通知。

- `:AER` - p. 136
- `:MTEenable` - p. 144
- `:MTERegister[:EVENt]` - p. 146
- `:OPEE` - p. 148
- `:OPERegister:CONDition` - p. 150
- `:OPERegister[:EVENt]` - p. 152
- `:OVLenable` - p. 154
- `:OVLRegister` - p. 156
- `:STATus` - p. 162
- `:TER` - p. 164
- `:SYSTem:DATE` - p. 539
- `:SYSTem:DSP` - p. 540
- `:SYSTem:ERRor` - p. 541
- `:SYSTem:LOCK` - p. 542
- `:SYSTem:MENU` - p. 543
- `:SYSTem:PERSona[:MANufacturer]` - p. 544
- `:SYSTem:PERSona[:MANufacturer]:DEFault` - p. 545
- `:SYSTem:PRESet` - p. 546
- `:SYSTem:PROTection:LOCK` - p. 549
- `:SYSTem:RLOGger` - p. 550
- `:SYSTem:RLOGger:DESTination` - p. 551
- `:SYSTem:RLOGger:DISPlay` - p. 552
- `:SYSTem:RLOGger:FNAMe` - p. 553
- `:SYSTem:RLOGger:STATe` - p. 554
- `:SYSTem:RLOGger:TRANsparent` - p. 555
- `:SYSTem:RLOGger:WMODe` - p. 556
- `:SYSTem:SETup` - p. 557
- `:SYSTem:TIME` - p. 559

## 注意事項

- `*RST` 會重設儀器；`*CLS` 會清除狀態資料及錯誤佇列。
- 分段擷取、二進位波形與序列匯流排有各自的選件或格式限制。
- 本文件是功能導覽，命令細節以完整參考檔及原手冊為準。

